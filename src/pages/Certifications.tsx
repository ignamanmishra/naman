import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Zap, Certificate } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Certifications: React.FC = () => {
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
          label="CERTIFICATIONS"
          title="40+ Professional Certifications & Training Credentials"
          subtitle="Continuous learning across AI, automation, cybersecurity, software, analytics and digital marketing."
        />

        <div className="mb-12">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 p-8 lg:p-12 backdrop-blur-xl text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Zap size={24} className="text-cyan-400" />
              <span className="text-5xl font-display font-bold text-white">40+</span>
            </div>
            <h3 className="text-white font-bold text-lg">Professional Certifications & Training Credentials</h3>
            <p className="text-muted text-sm mt-2">AI · Cybersecurity · Automation · Data · Marketing · Technology</p>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -8 }}
              className="p-4 rounded-2xl glass-card text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                <Certificate size={24} className="text-cyan-400" />
              </div>
              <h5 className="text-white font-bold text-sm mb-2">Certification Title {i + 1}</h5>
              <p className="text-xs text-muted">Issuing Organization</p>
              <p className="text-xs text-purple-400 mt-2">Credential ID available</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
          <p className="text-muted text-sm">
            <strong className="text-white">Note:</strong> 40+ is a self-reported total. Issuer, credential ID, completion date and
            verification links can be added when available. Do not fabricate certificate names, issuers, dates, IDs or links.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
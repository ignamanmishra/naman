import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Shield, Users, Heart, Monitor, Pill, Activity, Layers } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Healthcare: React.FC = () => {
  const location = useLocation()

  const modules = [
    { name: 'HMIS', icon: <Shield size={20} className="text-blue-400" /> },
    { name: 'OPD & IPD', icon: <Users size={20} className="text-cyan-400" /> },
    { name: 'Front Office', icon: <Activity size={20} className="text-purple-400" /> },
    { name: 'Doctor Module', icon: <Heart size={20} className="text-pink-400" /> },
    { name: 'Counsellor Module', icon: <Users size={20} className="text-indigo-400" /> },
    { name: 'Nursing', icon: <Activity size={20} className="text-emerald-400" /> },
    { name: 'OT', icon: <Shield size={20} className="text-orange-400" /> },
    { name: 'Lab', icon: <Pill size={20} className="text-green-400" /> },
    { name: 'Radiology', icon: <Monitor size={20} className="text-blue-400" /> },
    { name: 'Pharmacy', icon: <Pill size={20} className="text-purple-400" /> },
    { name: 'Medicine Management', icon: <Pill size={20} className="text-pink-400" /> },
    { name: 'HR & Billing', icon: <Users size={20} className="text-cyan-400" /> },
    { name: 'Inventory', icon: <Layers size={20} className="text-emerald-400" /> },
    { name: 'Hospital Reporting', icon: <Activity size={20} className="text-blue-400" /> },
  ]

  const benefits = [
    'Better operational visibility',
    'Reduced repetitive data entry',
    'Better reporting',
    'Improved interdepartmental workflows',
    'More structured IT operations',
    'Better system integration',
    'Faster access to management information',
  ]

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
          label="HEALTHCARE TECHNOLOGY"
          title="Transforming Hospital Operations Through Technology and Automation"
          subtitle="HMIS, OPD, IPD, OT, Lab, Radiology, Pharmacy, HR, Billing, Inventory and complete hospital workflow automation."
        />

        <div className="mb-12">
          <h4 className="text-white font-display font-bold mb-4">Hospital Modules & Systems I Work With</h4>
          <div className="grid md:grid-cols-4 lg:grid-cols-6 gap-3">
            {modules.map((m, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {m.icon}
                </div>
                <span className="text-sm text-muted font-medium">{m.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h4 className="text-white font-display font-bold mb-6">Software & Automation Solutions</h4>
            <ul className="space-y-3">
              {[
                'Checklist Management',
                'Delegation and Task Tracking',
                'Hospital Assets Automation',
                'HRFMS',
                'Payment FMS',
                'Complaint Management',
                'Balanced Scorecard',
                'Salon and Skin Clinic Management',
                'Reporting Dashboards',
                'Billing and Integration Workflows',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-muted text-sm">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-6">Benefits for Hospitals</h4>
            <div className="space-y-4">
              {benefits.map((b, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: -10 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
                  <span className="text-muted text-sm">{b}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 rounded-3xl border border-orange-500/20 bg-orange-500/5">
          <p className="text-muted text-sm">
            <strong className="text-orange-300">Disclaimer:</strong> I do not claim that technology replaces clinical judgment or guarantees medical outcomes.
            Biometric compatibility, device SDK availability and payroll rules must be verified before implementation.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
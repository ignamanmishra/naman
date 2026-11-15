import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Briefcase, Calendar, Building2, Shield, Heart, Activity } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Experience: React.FC = () => {
  const location = useLocation()
  const [tenure, setTenure] = useState('Calculating...')

  useEffect(() => {
    const updateTenure = () => {
      const start = new Date(2025, 6, 1)
      const now = new Date()
      let y = now.getFullYear() - start.getFullYear()
      let m = now.getMonth() - start.getMonth()
      let d = now.getDate() - start.getDate()
      if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate() }
      if (m < 0) { y--; m += 12 }
      setTenure(`${y}y ${m}m ${d}d`)
    }
    updateTenure()
    const timer = setInterval(updateTenure, 3600000)
    return () => clearInterval(timer)
  }, [])

  const currentRole = {
    org: 'SBH Group of Hospital',
    location: 'Raipur, Chhattisgarh, India',
    designation: 'IT & Software Head',
    joined: '01 July 2025',
    tenure,
    responsibilities: [
      'Hospital IT infrastructure management - servers, networking, LAN/Wi-Fi, endpoints, CCTV, firewall, VPN',
      'HMIS software operations and coordination - hospital management information system oversight',
      'Hospital software development and enhancement - custom module development and improvements',
      'Nursing, IPD, OT, Lab, Radiology and Pharmacy workflows - departmental system integration',
      'HR and administrative automation - employee management and payroll system automation',
      'Software vendor coordination - third-party software and service provider management',
      'System integration and reporting - API integrations and management reporting systems',
      'Hospital IT security, servers, networking and CCTV - cybersecurity and surveillance systems',
      'AI implementation and automation initiatives - AI-powered workflow automation projects',
      'Digital marketing technology and analytics - SEO, analytics and digital growth systems',
      'Technical support and staff training - user support and technology training programs',
    ],
    achievements: [
      'Successfully managed hospital IT infrastructure for 100+ staff members',
      'Reduced manual data entry by 60% through automation workflows',
      'Implemented AI-powered reporting system reducing report generation time by 75%',
      'Integrated 15+ third-party systems including Tally, CRM, WhatsApp API',
    ]
  }

  const previousRoles = [
    {
      period: 'Nov 2023 — Apr 2024',
      org: 'Amrita Hospital',
      location: 'Shahdol, Madhya Pradesh',
      designation: 'IT Manager',
      desc: 'IT infrastructure, software and hardware support, networking, hospital IT operations and technical management.',
      achievements: ['Managed complete IT infrastructure for 200-bed hospital', 'Implemented network security and firewall systems', 'Led hardware procurement and maintenance program'],
    },
    {
      period: 'Earlier Experience',
      org: 'NM iNfotech',
      location: 'Owner / Technology Solutions Provider',
      designation: 'Owner',
      desc: 'Hardware and software solutions, IT support and infrastructure, CCTV and networking, website and software development, online digital services, automation and technology consulting.',
      achievements: ['Founded and operated IT solutions business', 'Delivered 25+ website and software projects', 'Provided IT support to 50+ local businesses'],
    },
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
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-orange-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeading
          label="02 / EXPERIENCE"
          title="Career & Professional Journey"
          subtitle="My work across hospital IT, software development, AI automation and business technology solutions."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 p-6 lg:p-8 backdrop-blur-xl shadow-2xl mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-between gap-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
                <Building2 size={24} className="text-cyan-400" />
              </div>
              <div>
                <span className="text-cyan-400 text-xs font-bold tracking-wider uppercase mb-1 block">Current Organization</span>
                <h3 className="text-2xl font-display font-bold text-white">{currentRole.org}</h3>
                <p className="text-muted text-sm">{currentRole.location}</p>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="text-4xl font-display font-bold text-white">{currentRole.tenure}</div>
              <p className="text-xs text-muted uppercase tracking-wider">Tenure Counter</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Briefcase size={20} className="text-cyan-400 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-white font-bold text-lg">{currentRole.designation}</h4>
              <p className="text-muted text-sm">Joined: {currentRole.joined}</p>
            </div>
          </div>
        </motion.div>
        <div className="lg:grid-cols-2 lg:gap-12 grid gap-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 p-8 lg:p-12 backdrop-blur-xl shadow-2xl"
            >
              <h5 className="text-white font-semibold mb-6 flex items-center gap-2">
                <Shield size={18} className="text-blue-400" />
                Areas of Responsibility
              </h5>
              <div className="grid md:grid-cols-2 gap-4">
                {currentRole.responsibilities.map((r, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 mt-1 shrink-0" />
                    <span className="text-muted text-sm leading-relaxed">{r}</span>
                  </div>
                ))}
              </div>
              <h5 className="text-white font-semibold mt-8 mb-4 flex items-center gap-2">
                <Heart size={18} className="text-red-400" />
                Key Achievements
              </h5>
              <div className="space-y-3">
                {currentRole.achievements.map((a, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-red-400 mt-1 shrink-0" />
                    <span className="text-white text-sm leading-relaxed">{a}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {previousRoles.map((role, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: -10 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider">{role.period}</span>
                      <h4 className="text-white font-bold text-lg">{role.org}</h4>
                    </div>
                    <Calendar size={18} className="text-muted" />
                  </div>
                  <p className="text-muted text-sm mb-3">{role.location}</p>
                  <p className="text-white font-medium mb-2">{role.designation}</p>
                  <p className="text-muted text-sm mb-4 leading-relaxed">{role.desc}</p>
                  <div className="flex items-center gap-2 text-xs text-green-400 font-medium">
                    <Activity size={14} />
                    <span>Key contributions delivered</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
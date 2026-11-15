import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Code, Shield, Users, BarChart3, Settings, Brain, ArrowRight, Monitor, Zap } from 'lucide-react'

export const Home: React.FC = () => {
  const location = useLocation()

  const heroStats = [
    { value: '10+', label: 'Years IT Experience', color: 'text-orange-400', icon: <Monitor size={20} className="text-orange-400" /> },
    { value: '40+', label: 'Professional Certifications', color: 'text-red-400', icon: <Zap size={20} className="text-red-400" /> },
    { value: 'Healthcare IT', label: 'Software Operations', color: 'text-blue-400', icon: <Shield size={20} className="text-blue-400" /> },
    { value: 'AI & Automation', label: 'Business Expertise', color: 'text-green-400', icon: <Brain size={20} className="text-green-400" /> },
  ]

  const expertisePanels = [
    { title: 'Healthcare IT & HMIS', color: 'from-blue-500/20 to-blue-600/30 text-blue-400', border: 'border-blue-500/30', icon: <Users size={20} className="text-blue-400" />, desc: 'HMIS, LIS, OPD, IPD, OT, Lab, Radiology, Pharmacy' },
    { title: 'AI & Automation', color: 'from-purple-500/20 to-purple-600/30 text-purple-400', border: 'border-purple-500/30', icon: <Brain size={20} className="text-purple-400" />, desc: 'Claude, ChatGPT, Gemini, Workflow Automation' },
    { title: 'Full Stack Development', color: 'from-cyan-500/20 to-blue-600/30 text-cyan-400', border: 'border-cyan-500/30', icon: <Code size={20} className="text-cyan-400" />, desc: 'React, Node.js, .NET Core, C#, Tailwind' },
    { title: 'IT Infrastructure & Security', color: 'from-red-500/20 to-orange-600/30 text-red-400', border: 'border-red-500/30', icon: <Shield size={20} className="text-red-400" />, desc: 'Windows Server, AD, LAN, Firewall, VPN, CCTV' },
    { title: 'Digital Marketing Tech', color: 'from-green-500/20 to-emerald-600/30 text-green-400', border: 'border-green-500/30', icon: <BarChart3 size={20} className="text-green-400" />, desc: 'SEO, GEO, AEO, Meta Ads, Analytics' },
    { title: 'Enterprise Software Integration', color: 'from-pink-500/20 to-purple-600/30 text-pink-400', border: 'border-pink-500/30', icon: <Settings size={20} className="text-pink-400" />, desc: 'API, CRM, WhatsApp, SMS, Tally, ERP' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      key={location.pathname}
      className="min-h-screen relative overflow-hidden bg-[#071326] selection:bg-orange-500/30"
    >
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-red-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '6s' }} />
        <div className="absolute top-[30%] left-[50%] w-[700px] h-[700px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white text-xs font-bold tracking-wider uppercase mb-8 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Welcome to My Portfolio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 30 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-4 leading-tight"
          >
            Naman <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-blue-400 animate-gradient-x">Mishra</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl sm:text-2xl text-white/90 font-display font-medium mb-6"
          >
            IT &amp; Software Head | Full Stack Developer | AI Automation Specialist
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-muted text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
          >
            I design and develop complete technology systems that help businesses work smarter, automate operations and grow through AI. Currently IT &amp; Software Head at SBH Group of Hospital, Raipur.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="relative group"
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 shadow-2xl backdrop-blur-xl aspect-[4/5] group-hover:scale-105 transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-transparent to-purple-500/20" />
                <img
                  src="/assets/profile-premium.png"
                  alt="Naman Mishra - IT & Software Head, AI Automation Specialist"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#071326] via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 backdrop-blur flex items-center justify-center">
                    <Zap size={20} className="text-cyan-400" />
                  </div>
                  <span className="text-white font-semibold text-sm bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">IT & Software Head</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4"
            >
              {heroStats.map((stat, i) => (
                <div key={i} className="px-5 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-3 group hover:bg-white/10 transition-all duration-300 min-w-[200px]">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color.replace('text-', 'bg-')}/20 border ${stat.color.replace('text-', 'border-')}/30`}>
                    {stat.icon}
                  </div>
                  <div>
                    <span className={`text-2xl font-display font-bold ${stat.color}`}>{stat.value}</span>
                    <p className="text-white/70 text-xs">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="/about"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-purple-600 text-white font-semibold text-base shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:from-orange-400 hover:via-red-400 hover:to-blue-400 hover:shadow-[0_0_40px_rgba(249,115,22,0.6)] hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Read My Profile <ArrowRight size={20} />
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">Expertise Areas</h3>
            <p className="text-muted text-sm max-w-2xl mx-auto">Key domains where I deliver measurable business impact</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {expertisePanels.map((panel, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm group ${panel.border}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${panel.color} group-hover:scale-110 transition-transform`}>
                  {panel.icon}
                </div>
                <h4 className="text-white font-bold text-lg mb-2">{panel.title}</h4>
                <p className="text-white/70 text-sm leading-relaxed">{panel.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
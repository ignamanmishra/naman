import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { BarChart3, Search, Target, Smartphone, Share2, TrendingUp } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const DigitalMarketing: React.FC = () => {
  const location = useLocation()

  const services = [
    { title: 'Website SEO', icon: <Search size={20} className="text-blue-400" />, desc: 'Technical SEO, on-page SEO, local SEO and search visibility optimization.' },
    { title: 'Local SEO', icon: <Target size={20} className="text-cyan-400" />, desc: 'Google Business Profile optimization, local citations and location-based visibility.' },
    { title: 'Google Analytics 4', icon: <BarChart3 size={20} className="text-purple-400" />, desc: 'GA4 reporting, Search Console monitoring and performance analytics.' },
    { title: 'Meta Ads', icon: <Share2 size={20} className="text-pink-400" />, desc: 'Meta campaign management, audience research and ad performance analysis.' },
    { title: 'Social Media Strategy', icon: <Smartphone size={20} className="text-indigo-400" />, desc: 'Content calendar, campaign planning and multi-platform social media management.' },
    { title: 'Marketing Automation', icon: <TrendingUp size={20} className="text-emerald-400" />, desc: 'Lead capture, CRM integration, email automation and marketing workflow systems.' },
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
          label="DIGITAL MARKETING & SEO"
          title="Technology Meets Digital Growth"
          subtitle="SEO + Website + Social Media + Meta Ads + WhatsApp + CRM + Analytics = Complete Digital Growth System."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl glass-card"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                {svc.icon}
              </div>
              <h4 className="text-white font-bold text-lg mb-2">{svc.title}</h4>
              <p className="text-muted text-sm leading-relaxed">{svc.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 p-8 lg:p-12 backdrop-blur-xl">
          <h4 className="text-white font-display font-bold mb-6">How These Systems Connect</h4>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-muted text-sm">
            <span>SEO</span>
            <div className="w-1 h-16 bg-gradient-to-b from-cyan-500 to-purple-500 mx-2" />
            <span>Website</span>
            <div className="w-1 h-16 bg-gradient-to-b from-cyan-500 to-purple-500 mx-2" />
            <span>Social Media</span>
            <div className="w-1 h-16 bg-gradient-to-b from-cyan-500 to-purple-500 mx-2" />
            <span>Meta Ads</span>
            <div className="w-1 h-16 bg-gradient-to-b from-cyan-500 to-purple-500 mx-2" />
            <span>WhatsApp</span>
            <div className="w-1 h-16 bg-gradient-to-b from-cyan-500 to-purple-500 mx-2" />
            <span>CRM</span>
            <div className="w-1 h-16 bg-gradient-to-b from-cyan-500 to-purple-500 mx-2" />
            <span>Analytics</span>
          </div>
          <p className="text-muted text-sm mt-6">
            Better lead tracking · Improved marketing visibility · Faster campaign analysis ·
            More structured customer follow-ups · Better understanding of marketing performance.
          </p>
          <p className="text-xs text-orange-400 mt-4">
            No guarantee of sales, leads or number-one rankings. Work is measured against agreed targets and transparent reports.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
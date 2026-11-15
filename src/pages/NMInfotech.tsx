import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Zap, Phone, Mail, MapPin } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const NMInfotech: React.FC = () => {
  const location = useLocation()

  const services = [
    'IT Hardware and Software',
    'Website Development',
    'Custom Software Development',
    'IT Infrastructure',
    'CCTV and Networking',
    'AI Automation',
    'Business Process Automation',
    'Hospital Technology',
    'HRMS and Payroll Systems',
    'CRM and API Integration',
    'Digital Marketing Technology',
    'SEO and AI Search Optimization',
    'WhatsApp and SMS Integration',
    'Technical Consulting',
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
          label="NM iNFOTECH"
          title="My Business Brand"
          subtitle="NM iNfotech — IT Services & Solutions. Your Technology Partner for Software, AI, Automation and Digital Transformation."
        />

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 p-8 lg:p-12 backdrop-blur-xl shadow-2xl">
                <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                  <div className="lg:w-1/3">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,211,238,0.4)]">
                      <Zap size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white mb-2">NM iNfotech</h3>
                    <p className="text-cyan-400 font-semibold text-sm">IT Services &amp; Solutions</p>
                  </div>
                  <div className="lg:w-2/3">
                    <h4 className="text-white font-bold text-lg mb-4">Positioning</h4>
                    <p className="text-muted text-lg leading-relaxed mb-4">
                      Your Technology Partner for Software, AI, Automation and Digital Transformation.
                    </p>
                    <h4 className="text-white font-bold text-lg mb-4">Services</h4>
                    <ul className="space-y-2">
                      {services.map((s, i) => (
                        <li key={i} className="flex items-center gap-3 text-muted text-sm">
                          <div className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <h4 className="text-white font-display font-bold mb-6">Strong CTA</h4>
                <div className="space-y-4">
                  <a
                    href="/contact"
                    className="w-full py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-center text-lg hover:from-cyan-400 hover:to-purple-500 transition-all shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                  >
                    Request a Consultation
                  </a>
                  <a
                    href="/contact"
                    className="w-full py-5 rounded-2xl border border-white/20 bg-white/5 text-white font-semibold text-center text-lg hover:bg-white/10 transition-all"
                  >
                    Discuss Your Project
                  </a>
                  <a
                    href="https://wa.me/918989828902"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-5 rounded-2xl flex items-center justify-center gap-3 border border-white/20 bg-white/5 text-white font-semibold text-center text-lg hover:bg-white/10 transition-all"
                  >
                    <Phone size={20} className="text-green-400" />
                    Contact NM iNfotech via WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <h5 className="text-white font-bold text-sm mb-4">Contact NM iNfotech</h5>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-muted text-sm">
                    <Mail size={16} className="text-cyan-400" />
                    <span>info@namanmishra.in</span>
                  </li>
                  <li className="flex items-center gap-3 text-muted text-sm">
                    <Phone size={16} className="text-cyan-400" />
                    <span>+91 89898 28902</span>
                  </li>
                  <li className="flex items-center gap-3 text-muted text-sm">
                    <MapPin size={16} className="text-cyan-400" />
                    <span>Raipur, Chhattisgarh, India</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 p-6 backdrop-blur">
                <h5 className="text-white font-bold text-sm mb-4">Service Regions</h5>
                <ul className="space-y-2">
                  <li className="text-muted text-sm">Raipur, Chhattisgarh</li>
                  <li className="text-muted text-sm">Madhya Pradesh</li>
                  <li className="text-muted text-sm">Clients across India</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
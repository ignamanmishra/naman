import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Mail, Phone, MapPin, Send, Zap } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Contact: React.FC = () => {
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
          label="CONTACT"
          title="Let's Build Something Useful"
          subtitle="For AI automation, custom software, social media systems, search visibility, HRMS integration and healthcare technology projects."
        />

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <form className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 lg:p-12 backdrop-blur-xl shadow-2xl" onSubmit={(e) => {
                e.preventDefault()
                alert('Thank you for your message! I will get back to you soon.')
              }}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-cyan-300 mb-2">Full Name</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted focus:border-cyan-500 focus:outline-none transition-all" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-cyan-300 mb-2">Company / Organization</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted focus:border-cyan-500 focus:outline-none transition-all" placeholder="Company name" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-cyan-300 mb-2">Email Address</label>
                    <input type="email" required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted focus:border-cyan-500 focus:outline-none transition-all" placeholder="you@company.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-cyan-300 mb-2">Phone / WhatsApp</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted focus:border-cyan-500 focus:outline-none transition-all" placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-cyan-300 mb-2">Service Required</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted focus:border-cyan-500 focus:outline-none transition-all">
                    <option>AI Automation</option>
                    <option>Custom Software Development</option>
                    <option>Healthcare IT & Hospital Automation</option>
                    <option>HRMS & Payroll Automation</option>
                    <option>Digital Marketing & SEO</option>
                    <option>IT Infrastructure & Security</option>
                    <option>WhatsApp & SMS Integration</option>
                    <option>Business Consultation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-cyan-300 mb-2">Project Description</label>
                  <textarea required rows={4} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted focus:border-cyan-500 focus:outline-none transition-all" placeholder="Tell me about your project requirements..."></textarea>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-cyan-300 mb-2">Budget Range</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-500 focus:outline-none transition-all">
                      <option>Under ₹50,000</option>
                      <option>₹50,000 - ₹1,00,000</option>
                      <option>₹1,00,000 - ₹5,00,000</option>
                      <option>₹5,00,000+</option>
                      <option>Not Sure / Discussion Needed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-cyan-300 mb-2">Preferred Contact Method</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-500 focus:outline-none transition-all">
                      <option>Email</option>
                      <option>Phone</option>
                      <option>WhatsApp</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-lg hover:from-cyan-400 hover:to-purple-500 transition-all shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                  Send Message <Send size={20} className="ml-2" />
                </button>
              </form>
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 p-8 backdrop-blur-xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
                    <Zap size={24} className="text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-display font-bold">Direct Contact</h4>
                    <p className="text-muted text-sm">Reach out directly for project inquiries</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <Mail size={20} className="text-cyan-400 shrink-0" />
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">Email</p>
                      <p className="text-white font-medium">info@namanmishra.in</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <Phone size={20} className="text-cyan-400 shrink-0" />
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">Phone / WhatsApp</p>
                      <p className="text-white font-medium">+91 89898 28902</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <MapPin size={20} className="text-cyan-400 shrink-0" />
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">Location</p>
                      <p className="text-white font-medium">Raipur, Chhattisgarh, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <h5 className="text-white font-bold text-sm mb-6">Quick Actions</h5>
                <div className="space-y-3">
                  <a
                    href="mailto:info@namanmishra.in"
                    className="w-full py-3 rounded-xl border border-white/20 bg-white/5 text-left pl-4 text-white font-medium hover:bg-white/10 transition-all"
                  >
                    Email Me
                  </a>
                  <a
                    href="https://wa.me/918989828902"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl border border-white/20 bg-white/5 text-left pl-4 text-white font-medium hover:bg-white/10 transition-all"
                  >
                    WhatsApp Me
                  </a>
                  <a
                    href="tel:+918989828902"
                    className="w-full py-3 rounded-xl border border-white/20 bg-white/5 text-left pl-4 text-white font-medium hover:bg-white/10 transition-all"
                  >
                    Call Me
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
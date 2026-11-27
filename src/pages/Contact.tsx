import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Mail, Send, Shield, CheckCircle2, AlertCircle, X, ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    company: '',
    city: '',
    service: 'AI Automation & Agentic Workflows',
    projectDetails: '',
    budget: 'Under ₹50,000',
    timeframe: 'Within 2-4 weeks',
    consent: false,
    website: '', // Honeypot
  })

  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [submittedData, setSubmittedData] = useState<{ fullName: string; workEmail: string; service: string } | null>(null)

  const serviceOptions = [
    'AI Automation & Agentic Workflows',
    'Custom Software Development',
    'Healthcare IT & HMIS Solutions',
    'HRMS & Biometric Attendance Integration',
    'Business Process & Payroll Automation',
    'Digital Growth, SEO & GEO Optimization',
    'IT Infrastructure & Windows Server Support',
    'API & System Integration (Tally, CRM, ERP)',
    'AI Training & Executive Consultation',
    'Other Technology Solutions',
  ]

  const budgetOptions = [
    'Under ₹50,000',
    '₹50,000 — ₹1,00,000',
    '₹1,00,000 — ₹3,00,000',
    '₹3,00,000 — ₹5,00,000',
    '₹5,00,000+',
    'To be scoped / Discussion needed',
  ]

  const timeframeOptions = [
    'Urgent (Within 1 week)',
    'Within 2-4 weeks',
    'Within 1-3 months',
    'Exploratory / Planning stage',
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)

    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.')
      return
    }

    if (!formData.workEmail.trim() || !formData.workEmail.includes('@')) {
      setErrorMessage('Please enter a valid work email address.')
      return
    }

    if (!formData.projectDetails.trim() || formData.projectDetails.length < 15) {
      setErrorMessage('Please describe your requirement in at least 15 characters.')
      return
    }

    if (!formData.consent) {
      setErrorMessage('Please check the consent box to be contacted by email.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit enquiry. Please try again.')
      }

      setSubmittedData({
        fullName: formData.fullName,
        workEmail: formData.workEmail,
        service: formData.service,
      })
      setShowSuccessModal(true)
      setFormData({
        fullName: '',
        workEmail: '',
        company: '',
        city: '',
        service: 'AI Automation & Agentic Workflows',
        projectDetails: '',
        budget: 'Under ₹50,000',
        timeframe: 'Within 2-4 weeks',
        consent: false,
        website: '',
      })
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error. Please try again or email directly to info@namanmishra.in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#e85429]/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#44584d]/15 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="DIRECT EMAIL INQUIRY"
          title="Let's build something resilient."
          subtitle="Direct, private consultation for custom software, AI workflow automation, healthcare IT, HRMS, and enterprise systems."
        />

        <div className="grid lg:grid-cols-12 gap-10 items-start mt-6">
          {/* Left Form Viewport Card */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[32px] sm:rounded-[40px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/10">
                <div className="w-10 h-10 rounded-full bg-[#e85429] flex items-center justify-center text-white shadow-sm">
                  <Mail size={18} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-normal text-white">Send an Email Enquiry</h3>
                  <p className="text-xs text-white/60">Strictly email-only communication. Direct review by Naman Mishra.</p>
                </div>
              </div>

              {errorMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-red-500/20 border border-red-500/30 text-red-200 text-xs sm:text-sm flex items-start gap-3">
                  <AlertCircle size={18} className="text-red-400 mt-0.5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ff8c6d] font-semibold mb-2">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:border-[#e85429] focus:outline-none transition-all text-sm"
                      placeholder="e.g. Naman Mishra"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ff8c6d] font-semibold mb-2">
                      Work Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:border-[#e85429] focus:outline-none transition-all text-sm"
                      placeholder="e.g. Naman@company.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ff8c6d] font-semibold mb-2">
                      Company / Organization <span className="text-white/40 text-[10px] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:border-[#e85429] focus:outline-none transition-all text-sm"
                      placeholder="e.g. NM Info"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ff8c6d] font-semibold mb-2">
                      City / Location <span className="text-white/40 text-[10px] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:border-[#e85429] focus:outline-none transition-all text-sm"
                      placeholder="e.g. Raipur / Bhopal / Indore"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#ff8c6d] font-semibold mb-2">
                    Service Required <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#23332c] border border-white/15 text-white focus:border-[#e85429] focus:outline-none transition-all text-sm"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#1b2621] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#ff8c6d] font-semibold mb-2">
                    Project / Requirement Details <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.projectDetails}
                    onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:border-[#e85429] focus:outline-none transition-all text-sm"
                    placeholder="Describe your current manual bottle-neck, system requirement, or automation goals..."
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ff8c6d] font-semibold mb-2">
                      Approximate Budget <span className="text-white/40 text-[10px] font-normal">(Optional)</span>
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#23332c] border border-white/15 text-white focus:border-[#e85429] focus:outline-none transition-all text-sm"
                    >
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#1b2621] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ff8c6d] font-semibold mb-2">
                      Preferred Timeframe <span className="text-white/40 text-[10px] font-normal">(Optional)</span>
                    </label>
                    <select
                      value={formData.timeframe}
                      onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#23332c] border border-white/15 text-white focus:border-[#e85429] focus:outline-none transition-all text-sm"
                    >
                      {timeframeOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#1b2621] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-white/20 bg-white/10 text-[#e85429] focus:ring-[#e85429]"
                    />
                    <span className="text-xs text-white/70 leading-relaxed">
                      I agree to be contacted via email regarding this technical enquiry. My contact details will not be shared or used for spam.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-sm shadow-xl hover:scale-[1.02] active:scale-98 disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending Secure Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Enquiry by Email</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Right Info Column in Soft Sage */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-[32px] bg-[#dce5df] p-8 border border-black/5 shadow-md text-[#16221b]">
              <h4 className="text-lg font-serif font-bold mb-6 flex items-center gap-2 text-[#16221b]">
                <Shield size={18} className="text-[#e85429]" />
                <span>Contact Details</span>
              </h4>

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#566c60] font-semibold block">Primary Email</span>
                  <a href="mailto:info@namanmishra.in" className="text-base font-semibold text-[#16221b] hover:text-[#e85429] transition-colors underline">
                    info@namanmishra.in
                  </a>
                  <p className="text-xs text-[#566c60] mt-0.5">Encrypted and directly monitored inbox</p>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#566c60] font-semibold block">Office Location</span>
                  <p className="text-base font-semibold text-[#16221b]">Raipur, Chhattisgarh, India</p>
                  <p className="text-xs text-[#566c60] mt-0.5">Serving CG, Madhya Pradesh &amp; Pan-India</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#c6d4cb] space-y-3">
                <div className="flex items-start gap-2 text-xs text-[#44584d]">
                  <CheckCircle2 size={14} className="text-[#e85429] mt-0.5 shrink-0" />
                  <span>Enquiry is logged and delivered directly.</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-[#44584d]">
                  <CheckCircle2 size={14} className="text-[#e85429] mt-0.5 shrink-0" />
                  <span>Our team will connect with you shortly via email.</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-[#44584d]">
                  <CheckCircle2 size={14} className="text-[#e85429] mt-0.5 shrink-0" />
                  <span>Naman Mishra evaluates scoping and responds directly.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submission Success Modal Popup */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-10 shadow-2xl border border-white/15 overflow-hidden text-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowSuccessModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all"
                aria-label="Close Modal"
              >
                <X size={18} />
              </button>

              {/* Glowing Terracotta Icon Circle */}
              <div className="w-16 h-16 rounded-full bg-[#e85429] flex items-center justify-center mx-auto mb-6 shadow-xl text-white">
                <CheckCircle2 size={32} />
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                Enquiry Submitted Successfully!
              </h3>

              <p className="text-white/80 text-sm leading-relaxed mb-6 font-light">
                Thank you{submittedData?.fullName ? `, ${submittedData.fullName}` : ''}! Your requirement has been safely delivered to Naman Mishra. Our team will connect with you shortly.
              </p>

              {/* Submitted Details Card */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-6 text-left space-y-2 text-xs text-white/75">
                <div className="flex justify-between">
                  <span className="text-white/50">Primary Email:</span>
                  <span className="font-semibold text-white">{submittedData?.workEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">Service Area:</span>
                  <span className="font-semibold text-white">{submittedData?.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">Recipient:</span>
                  <span className="font-semibold text-[#ff8c6d]">info@namanmishra.in</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-xs shadow-md transition-all"
                >
                  Close &bull; Continue Browsing
                </button>
                <Link
                  to="/"
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/15 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Return to Overview</span>
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

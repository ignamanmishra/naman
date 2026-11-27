import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { certifications, certificationCategories } from '../data/certifications'

export const Certifications: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeading
          label="PROFESSIONAL CREDENTIALS"
          title="Certifications & Continuous Learning"
          subtitle="Self-reported total of 40+ credentials across AI, cybersecurity, software architecture, healthcare, and digital operations."
        />

        {/* Highlight Card */}
        <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold block mb-2">
              Credential Overview
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3">
              40+ Professional Certifications
            </h3>
            <p className="text-sm text-white/75 max-w-xl leading-relaxed">
              Continuous learning across Google AI, AI Automation, Cybersecurity, Data Analysis, and Modern Technology Systems.
            </p>
          </div>

          <div className="w-32 h-32 rounded-3xl bg-[#e85429] flex flex-col items-center justify-center text-white shrink-0 shadow-xl">
            <span className="text-4xl font-serif font-black">40+</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold opacity-90 mt-1">Credentials</span>
          </div>
        </div>

        {/* Verified Sample Cards */}
        <div>
          <h4 className="text-2xl font-serif font-bold text-[#16221b] mb-6">Verified Learning Modules</h4>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-white border border-black/5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono text-[#e85429] font-bold uppercase tracking-wider block mb-2">
                    {cert.category}
                  </span>
                  <h5 className="text-sm font-bold text-[#16221b] leading-snug mb-3">{cert.title}</h5>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#44584d]">
                  <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                  <span>Verified Credential</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Categories Pills */}
        <div className="p-8 rounded-[32px] bg-[#dce5df] border border-black/5">
          <h5 className="text-xs font-mono uppercase tracking-widest text-[#44584d] font-bold mb-4">
            Knowledge Tracks
          </h5>
          <div className="flex flex-wrap gap-2">
            {certificationCategories.map((c, i) => (
              <span key={i} className="px-3.5 py-1.5 rounded-full bg-white text-xs font-medium text-[#16221b] shadow-sm">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

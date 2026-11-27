import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'

export const ThankYou: React.FC = () => {
  const location = useLocation()
  const state = (location.state as { fullName?: string; workEmail?: string; service?: string } | null) || {}

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-[#edf2ee]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="max-w-xl w-full rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden"
      >
        <div className="w-16 h-16 rounded-full bg-[#e85429] flex items-center justify-center mx-auto mb-6 shadow-lg text-white">
          <CheckCircle2 size={32} />
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3">
          Enquiry Submitted Successfully!
        </h1>

        <p className="text-white/80 text-sm leading-relaxed mb-6 font-light">
          Thank you{state.fullName ? `, ${state.fullName}` : ''}! Your requirement has been safely delivered to Naman Mishra. Our team will connect with you shortly.
        </p>

        {state.service && (
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-xs text-white/90 mb-8 border border-white/15">
            Service: {state.service}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-xs shadow-md transition-all"
          >
            Back to Overview
          </Link>
          <Link
            to="/knowledge-hub"
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/15 transition-all flex items-center justify-center gap-1.5"
          >
            <span>Explore Knowledge Hub</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

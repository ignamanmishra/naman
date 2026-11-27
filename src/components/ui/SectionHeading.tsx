import React from 'react'
import { motion } from 'framer-motion'

interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
  centered?: boolean
  dark?: boolean
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  centered = false,
  dark = false,
}) => {
  return (
    <div className={`mb-10 ${centered ? 'text-center max-w-3xl mx-auto' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${
          dark
            ? 'bg-white/10 text-[#ffb199] border border-white/15'
            : 'bg-[#e85429]/10 text-[#e85429] border border-[#e85429]/20'
        }`}
      >
        <span>{label}</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-tight mb-4 ${
          dark ? 'text-white' : 'text-[#16221b]'
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`text-base sm:text-lg leading-relaxed ${
            dark ? 'text-white/75' : 'text-[#44584d]'
          } ${centered ? 'mx-auto' : 'max-w-2xl'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

import React from 'react'
import { motion } from 'framer-motion'
import { skillCategories } from '../data/skills'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Skills: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <SectionHeading
          label="TECHNICAL STACK"
          title="Skills & Core Capabilities"
          subtitle="Software development, database architecture, infrastructure, hospital systems, and automation disciplines."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-[32px] bg-white p-7 shadow-md border border-black/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#edf2ee] flex items-center justify-center text-lg border border-black/5">
                    {cat.icon}
                  </div>
                  <h4 className="text-xl font-serif font-bold text-[#16221b]">{cat.title}</h4>
                </div>
                <p className="text-xs text-[#566c60] mb-5 leading-relaxed">{cat.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, j) => (
                    <span
                      key={j}
                      className="px-3 py-1.5 rounded-full bg-[#edf2ee] border border-black/5 text-xs text-[#16221b] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

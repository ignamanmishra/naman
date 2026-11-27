import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '../components/ui/SectionHeading'
import { projects } from '../data/projects'

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState('all')

  const categories = [
    { id: 'all', label: 'All Systems' },
    { id: 'Healthcare IT', label: 'Healthcare IT' },
    { id: 'Enterprise Software', label: 'Enterprise Software' },
    { id: 'Automation', label: 'Automation & AI' },
    { id: 'Web Development', label: 'Web Applications' },
  ]

  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <SectionHeading
          label="PORTFOLIO & CASE STUDIES"
          title="Projects & Systems Delivered"
          subtitle="Explore delivered systems across hospital management, automation pipelines, biometric integrations, and enterprise software."
        />

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                filter === cat.id
                  ? 'bg-[#1b2621] text-white shadow-md'
                  : 'bg-white text-[#44584d] hover:bg-black/5 border border-black/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, idx) => (
            <motion.div
              key={idx}
              layout
              className="rounded-[32px] bg-white p-7 shadow-md border border-black/5 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#e85429] font-bold block mb-2">
                  {p.category}
                </span>
                <h3 className="text-xl font-serif font-bold text-[#16221b] mb-3">
                  {p.title}
                </h3>
                <p className="text-xs text-[#566c60] leading-relaxed mb-4">
                  {p.overview}
                </p>

                <div className="p-4 rounded-2xl bg-[#edf2ee] border border-black/5 mb-4 text-xs text-[#16221b]">
                  <strong className="block text-[11px] text-[#44584d] mb-1">Architecture Solution:</strong>
                  {p.solution}
                </div>
              </div>

              <div className="pt-4 border-t border-black/5 flex flex-wrap gap-1.5">
                {p.technologies.map((t, tIdx) => (
                  <span key={tIdx} className="px-2.5 py-1 rounded-full bg-[#dce5df] text-[10px] font-mono text-[#16221b]">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

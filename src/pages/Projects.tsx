import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  CheckCircle2, 
  ArrowRight, 
  Workflow
} from 'lucide-react'
import { projects, Project } from '../data/projects'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all')

  const filterTabs = [
    { id: 'all', label: 'All Systems', count: projects.length },
    { id: 'Operations & HR', label: 'Operations & HR', count: projects.filter(p => p.category === 'Operations & HR').length },
    { id: 'Compliance & Assets', label: 'Compliance & Assets', count: projects.filter(p => p.category === 'Compliance & Assets').length },
    { id: 'Healthcare IT', label: 'Healthcare IT', count: projects.filter(p => p.category === 'Healthcare IT').length },
    { id: 'Enterprise Automation', label: 'Enterprise Automation', count: projects.filter(p => p.category === 'Enterprise Automation').length },
    { id: 'Bespoke Software', label: 'Bespoke Software', count: projects.filter(p => p.category === 'Bespoke Software').length },
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter((p: Project) => p.category === activeFilter)

  return (
    <div className="min-h-screen bg-[#edf2ee] text-[#16221b] py-10 sm:py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#e85429]/20 selection:text-[#e85429]">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        
        {/* ========================================================= */}
        {/* HEADER HERO SECTION */}
        {/* ========================================================= */}
        <div className="space-y-4">
          <SectionHeading
            label="PRODUCTION-TESTED SOFTWARE SUITE"
            title="Enterprise Systems & Automation Architecture"
            subtitle="Custom-engineered web platforms, compliance engines, and automated operational pipelines actively driving hospital, workforce, and multi-branch business operations."
          />

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#1b2621] text-white shadow-sm border border-white/10">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-white leading-none">13+</div>
              <div className="text-[11px] font-mono text-[#ff8c6d] uppercase tracking-wider mt-1.5 font-semibold">Specialized Systems</div>
              <div className="text-[10px] text-white/60 mt-1">Production-deployed & validated</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#1b2621] text-white shadow-sm border border-white/10">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-emerald-400 leading-none">99.9%</div>
              <div className="text-[11px] font-mono text-emerald-300 uppercase tracking-wider mt-1.5 font-semibold">Operational Reliability</div>
              <div className="text-[10px] text-white/60 mt-1">Zero-downtime server architecture</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#1b2621] text-white shadow-sm border border-white/10">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-white leading-none">0-Drop</div>
              <div className="text-[11px] font-mono text-[#ff8c6d] uppercase tracking-wider mt-1.5 font-semibold">Task Accountability</div>
              <div className="text-[10px] text-white/60 mt-1">Automated escalation telemetry</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#1b2621] text-white shadow-sm border border-white/10">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-white leading-none">Low-Cost</div>
              <div className="text-[11px] font-mono text-emerald-300 uppercase tracking-wider mt-1.5 font-semibold">Tailored Architecture</div>
              <div className="text-[10px] text-white/60 mt-1">Zero recurring per-user penalties</div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CATEGORY FILTER PILLS */}
        {/* ========================================================= */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#1b2621] text-white shadow-md scale-[1.02]'
                    : 'bg-[#dce5df] text-[#44584d] hover:bg-white hover:text-[#16221b]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                  isActive ? 'bg-[#e85429] text-white' : 'bg-black/10 text-[#44584d]'
                }`}>
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* ========================================================= */}
        {/* PROJECT MATRIX CARDS GRID */}
        {/* ========================================================= */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((p: Project) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="rounded-[28px] bg-white border border-black/5 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                {/* Card Header & Accent Band */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#edf2ee] text-[#1b2621] text-[10px] font-mono font-semibold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e85429]" />
                      {p.category}
                    </span>

                    {/* Operational KPI Badge */}
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1b2621] text-white text-[11px] font-semibold">
                      <span className="text-[#ff8c6d] font-mono font-bold">{p.metric.value}</span>
                      <span className="text-[10px] text-white/80 font-normal">{p.metric.label}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#16221b] leading-snug group-hover:text-[#e85429] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#566c60] mt-1.5 font-medium leading-relaxed">
                      {p.tagline}
                    </p>
                  </div>

                  {/* Problem & Solution Architecture Block */}
                  <div className="space-y-2.5 pt-1">
                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/50 text-xs">
                      <span className="font-semibold text-amber-900 block mb-0.5 text-[11px]">
                        The Operational Challenge:
                      </span>
                      <p className="text-amber-800/90 leading-relaxed text-[11px]">
                        {p.problem}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#edf2ee] border border-black/5 text-xs">
                      <span className="font-semibold text-[#1b2621] block mb-0.5 text-[11px]">
                        Engineered Solution:
                      </span>
                      <p className="text-[#44584d] leading-relaxed text-[11px]">
                        {p.solution}
                      </p>
                    </div>
                  </div>

                  {/* Key Capabilities List */}
                  <div className="pt-2">
                    <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#566c60] block mb-2.5">
                      Core Functional Capabilities:
                    </span>
                    <ul className="space-y-1.5">
                      {p.features.slice(0, 4).map((f: string, fIdx: number) => (
                        <li key={fIdx} className="text-xs text-[#16221b] flex items-start gap-2">
                          <CheckCircle2 size={13} className="text-[#e85429] shrink-0 mt-0.5" />
                          <span className="leading-tight">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: Integrations & Tech */}
                <div className="p-6 bg-[#f7faf8] border-t border-black/5 space-y-3">
                  {/* Integrations bar */}
                  <div>
                    <span className="text-[10px] uppercase font-mono font-semibold tracking-wider text-[#566c60] block mb-1.5">
                      Active Integrations:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {p.integrations.map((item: string, iIdx: number) => (
                        <span 
                          key={iIdx} 
                          className="px-2 py-0.5 rounded-md bg-white border border-black/10 text-[10px] font-medium text-[#16221b] shadow-2xs"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {p.technologies.map((tech: string, tIdx: number) => (
                      <span 
                        key={tIdx} 
                        className="px-2 py-0.5 rounded-full bg-[#dce5df] text-[9px] font-mono text-[#2b3c33]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ========================================================= */}
        {/* CUSTOM BESPOKE SOFTWARE ENGINEERING SECTION */}
        {/* ========================================================= */}
        <section className="rounded-[32px] bg-gradient-to-br from-[#1b2621] via-[#24352c] to-[#16221b] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-white/10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#e85429]/20 rounded-full blur-[110px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-mono text-[#ff8c6d]">
              <Workflow size={12} />
              <span>CUSTOM BUSINESS ARCHITECTURE &bull; APKE WORKFLOW KE ACCORDING</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal leading-tight">
              Need custom software built to your exact business workflow?
            </h2>

            <p className="text-white/80 text-sm sm:text-base leading-relaxed font-light">
              We design, build, and deploy specialized web software tailored to your organization. 
              Whether you need automated WhatsApp customer dispatch, real-time biometric integration, 
              custom database synchronization with Tally ERP, or a multi-department portal — we engineer 
              it at affordable cost without recurring per-user fees.
            </p>

            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                <div className="text-sm font-semibold text-white mb-1">WhatsApp & Email Engines</div>
                <div className="text-[11px] text-white/70">Automated invoices, alerts, reminders & PDF reports.</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                <div className="text-sm font-semibold text-white mb-1">Affordable & Rapid Delivery</div>
                <div className="text-[11px] text-white/70">Direct architectural build with zero monthly license bloat.</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                <div className="text-sm font-semibold text-white mb-1">Hardware & Database Sync</div>
                <div className="text-[11px] text-white/70">Biometric machines, thermal printers & SQL bridges.</div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-xs tracking-wide shadow-lg hover:scale-105 transition-all inline-flex items-center gap-2"
              >
                <span>Discuss Your System Architecture</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/software-development"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-xs transition-all"
              >
                Explore Engineering Methodologies
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}

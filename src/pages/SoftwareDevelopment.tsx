import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Server, Database, Layers, ArrowRight, Shield } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const SoftwareDevelopment: React.FC = () => {
  const lifecycleSteps = [
    {
      step: '01',
      title: 'Discovery & Workflow Audit',
      desc: 'Mapping operational bottlenecks, manual spreadsheets, and departmental handoffs to specify exact requirements.',
    },
    {
      step: '02',
      title: 'Architecture & Database Design',
      desc: 'Designing normalized SQL schemas (PostgreSQL / MSSQL / MySQL), modular APIs, role-based access control, and data integrity.',
    },
    {
      step: '03',
      title: 'Modern Frontend Engineering',
      desc: 'Building responsive, type-safe, accessible user interfaces using React, TypeScript, and modern design systems.',
    },
    {
      step: '04',
      title: 'Backend APIs & Integration',
      desc: 'Developing high-throughput RESTful endpoints using Node.js or .NET Core (C#) with secure authentication and webhook support.',
    },
    {
      step: '05',
      title: 'Testing, Deployment & Maintenance',
      desc: 'Continuous integration, staging validation, user acceptance testing, production monitoring, and zero-downtime updates.',
    },
  ]

  const capabilities = [
    {
      title: 'Custom Enterprise Portals',
      icon: <Layers size={22} className="text-[#e85429]" />,
      desc: 'Tailored administrative web applications, internal tools, role-based dashboards, and operational trackers built to your exact business rules.',
      tech: ['React', 'TypeScript', 'Node.js', '.NET Core'],
    },
    {
      title: 'Robust Database & Data Pipelines',
      icon: <Database size={22} className="text-[#e85429]" />,
      desc: 'High-reliability relational schemas in Microsoft SQL Server, PostgreSQL, and MySQL with stored procedures, views, and data warehousing.',
      tech: ['MSSQL', 'PostgreSQL', 'MySQL', 'Data Modeling'],
    },
    {
      title: 'System Integration Middleware',
      icon: <Server size={22} className="text-[#e85429]" />,
      desc: 'Connecting disconnected third-party platforms — syncing ERP, accounting software (Tally), CRM leads, and communication channels seamlessly.',
      tech: ['REST APIs', 'Webhooks', 'Tally XML/ODBC', 'JSON/XML'],
    },
    {
      title: 'Healthcare & Clinical Applications',
      icon: <Shield size={22} className="text-[#e85429]" />,
      desc: 'HIPAA/DISHA-aware hospital workflows including appointment scheduling, OPD/IPD tracking, doctor consultations, and lab test reporting.',
      tech: ['HMIS Modules', 'LIS Middleware', 'Audit Trails'],
    },
  ]

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeading
          label="PRACTICE CAPABILITY"
          title="Custom Software Development"
          subtitle="Engineering bespoke web applications, enterprise systems, and database workflows designed around the way your organization actually functions."
        />

        {/* Hero Card */}
        <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold block mb-3">
              Modern Full Stack Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-4 leading-tight">
              Software built for operational clarity, not generic template lock-in.
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8 font-light">
              Off-the-shelf software often forces businesses to compromise their unique workflows or pay recurring fees for bloated features. I architect tailored, scalable web software using React, TypeScript, Node.js, and .NET Core — ensuring your data stays owned, secure, and precisely aligned with your operational model.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-xs shadow-md transition-all"
              >
                Discuss Your Software Needs
              </Link>
              <Link
                to="/projects"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/15 transition-all flex items-center gap-1.5"
              >
                <span>View Delivered Projects</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {capabilities.map((cap, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="p-8 rounded-[32px] bg-white border border-black/5 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#edf2ee] border border-black/5 flex items-center justify-center mb-6">
                  {cap.icon}
                </div>
                <h4 className="text-xl font-serif font-bold text-[#16221b] mb-3">{cap.title}</h4>
                <p className="text-xs text-[#566c60] leading-relaxed mb-6">{cap.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-black/5">
                {cap.tech.map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-full bg-[#edf2ee] text-[10px] text-[#16221b] font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lifecycle */}
        <div className="rounded-[36px] bg-[#dce5df] p-8 sm:p-12 border border-black/5 shadow-md">
          <h3 className="text-2xl font-serif font-bold text-[#16221b] mb-6">Implementation Lifecycle</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {lifecycleSteps.map((step, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white/70 border border-black/5 flex flex-col justify-between">
                <div>
                  <span className="text-2xl font-serif font-bold text-[#e85429] mb-2 block">{step.step}</span>
                  <h5 className="text-sm font-bold text-[#16221b] mb-2">{step.title}</h5>
                  <p className="text-xs text-[#566c60] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

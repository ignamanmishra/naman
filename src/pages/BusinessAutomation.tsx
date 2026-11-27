import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Fingerprint, CalendarCheck, FileSpreadsheet, CheckCircle2, Cpu } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const BusinessAutomation: React.FC = () => {
  const systems = [
    {
      title: 'Biometric Attendance & Shift Sync',
      icon: <Fingerprint size={22} className="text-[#e85429]" />,
      desc: 'Integrating biometric attendance hardware with custom web dashboards — processing multi-shift rotations, late penalties, and OT approvals automatically.',
      features: ['Device API/Push SDK sync', 'Rotational shift logic', 'Grace period & overtime rules', 'Leave integration'],
    },
    {
      title: 'Automated Payroll & Salary Processing',
      icon: <FileSpreadsheet size={22} className="text-[#e85429]" />,
      desc: 'Converting verified attendance logs into monthly payroll calculations — factoring deductions, advances, PF/ESIC allowances, and generating instant digital salary slips.',
      features: ['Automated calculation engine', 'PDF payslip dispatch', 'Bank disbursement format', 'Audit logs'],
    },
    {
      title: 'Checklist & Delegation Management',
      icon: <CalendarCheck size={22} className="text-[#e85429]" />,
      desc: 'Eliminating operational oversight failure through automated recurring task assignments, photographic proof submissions, escalation triggers, and compliance dashboards.',
      features: ['Daily/Weekly/Monthly cycles', 'Photo verification upload', 'Manager escalation alerts', 'Staff accountability score'],
    },
    {
      title: 'CRM & Lead Lifecycle Automation',
      icon: <Cpu size={22} className="text-[#e85429]" />,
      desc: 'Connecting website lead forms, paid ad channels, and customer touchpoints into CRM pipelines with immediate automated notifications and status tracking.',
      features: ['API webhook capture', 'Lead distribution rules', 'Follow-up reminders', 'Conversion analytics'],
    },
  ]

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeading
          label="PRACTICE CAPABILITY"
          title="Business Process & Systems Automation"
          subtitle="Replacing repetitive clerical manual tasks with connected, auditable digital pipelines across HR, payroll, operational checklists, and CRM."
        />

        {/* Hero Card */}
        <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold block mb-3">
              Operational Efficiency Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-4 leading-tight">
              Eliminate manual data re-entry and disconnected spreadsheets.
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8 font-light">
              When business operations rely on paper registers or manual Excel copy-pasting, errors accumulate and managerial visibility disappears. I design unified automation systems that bridge biometric devices, payroll math, staff checklists, and executive reporting into one transparent workflow.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-xs shadow-md transition-all"
              >
                Discuss a Process Audit
              </Link>
              <Link
                to="/projects"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/15 transition-all"
              >
                Explore Case Studies
              </Link>
            </div>
          </div>
        </div>

        {/* Systems Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {systems.map((sys, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="p-8 rounded-[32px] bg-white border border-black/5 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#edf2ee] border border-black/5 flex items-center justify-center mb-6">
                  {sys.icon}
                </div>
                <h4 className="text-xl font-serif font-bold text-[#16221b] mb-3">{sys.title}</h4>
                <p className="text-xs text-[#566c60] leading-relaxed mb-6">{sys.desc}</p>
              </div>
              <div className="pt-4 border-t border-black/5 grid grid-cols-2 gap-2 text-xs text-[#16221b]">
                {sys.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-[#e85429] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

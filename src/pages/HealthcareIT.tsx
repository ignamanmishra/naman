import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Activity, Users, FileText, HeartPulse, Building2, Stethoscope } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const HealthcareIT: React.FC = () => {
  const hospitalWorkflows = [
    {
      title: 'HMIS Administration & Module Oversight',
      desc: 'Complete lifecycle coordination of Hospital Management Information Systems — managing doctor schedules, bed allocations, billing modules, and departmental permissions.',
      icon: <Building2 size={20} className="text-[#e85429]" />,
    },
    {
      title: 'Clinical & Departmental Operations',
      desc: 'Bridging workflows across OPD, IPD, OT, Nursing, Emergency, Diagnostic Laboratories, Radiology, and Pharmacy to eliminate paper delays.',
      icon: <Stethoscope size={20} className="text-[#e85429]" />,
    },
    {
      title: 'LIS & Laboratory Integration Middleware',
      desc: 'Interfacing diagnostic lab analyzers with central electronic records, reducing transcription errors and expediting patient report turnaround.',
      icon: <Activity size={20} className="text-[#e85429]" />,
    },
    {
      title: 'Hospital Asset & Equipment Management',
      desc: 'Digital logging of biomedical maintenance schedules, calibration deadlines, breakdown tickets, and AMC vendor coordination.',
      icon: <HeartPulse size={20} className="text-[#e85429]" />,
    },
    {
      title: 'Tally & Accounting Synchronization',
      desc: 'Reconciling daily hospital collection data, patient bills, pharmacy sales, and vendor invoices directly into accounting ledgers.',
      icon: <FileText size={20} className="text-[#e85429]" />,
    },
    {
      title: 'Staff Training & Technical Adoption',
      desc: 'Ensuring hospital nurses, receptionists, pharmacists, and medical officers comfortably adopt digital tools through continuous on-ground training.',
      icon: <Users size={20} className="text-[#e85429]" />,
    },
  ]

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeading
          label="HEALTHCARE LEADERSHIP"
          title="Healthcare IT & Hospital Systems"
          subtitle="Hospital information systems, clinical workflow coordination, 24/7 infrastructure resilience, and digital patient record operations."
        />

        {/* Hero Card */}
        <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold block mb-3">
              Active Executive Role: SBH Group of Hospital, Raipur
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-4 leading-tight">
              Leading the digital backbone of premier healthcare in Chhattisgarh.
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8 font-light">
              Managing 24/7 IT uptime, Active Directory security, multi-departmental HMIS operations, third-party vendor integrations, and staff digital literacy across hospital units.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/experience"
                className="px-6 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-xs shadow-md transition-all"
              >
                View Healthcare Tenure
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/15 transition-all"
              >
                Contact for Healthcare Consultation
              </Link>
            </div>
          </div>
        </div>

        {/* Workflows Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitalWorkflows.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="p-7 rounded-[32px] bg-white border border-black/5 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#edf2ee] border border-black/5 flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h4 className="text-lg font-serif font-bold text-[#16221b] mb-2">{item.title}</h4>
                <p className="text-xs text-[#566c60] leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

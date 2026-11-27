import React, { useEffect, useState } from 'react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Experience: React.FC = () => {
  const [tenure, setTenure] = useState('Calculating...')

  useEffect(() => {
    const updateTenure = () => {
      const start = new Date(2025, 6, 1) // 01 July 2025
      const now = new Date()
      let y = now.getFullYear() - start.getFullYear()
      let m = now.getMonth() - start.getMonth()
      let d = now.getDate() - start.getDate()
      if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate() }
      if (m < 0) { y--; m += 12 }
      setTenure(`${y}y ${m}m ${d}d`)
    }
    updateTenure()
    const timer = setInterval(updateTenure, 3600000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeading
          label="CAREER HISTORY"
          title="Professional Journey & Tenure"
          subtitle="My work across hospital IT, software development, AI automation and business technology solutions."
        />

        {/* Current Active Role Card */}
        <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e85429]/20 text-[#ff8c6d] text-xs font-semibold mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e85429] animate-pulse" />
                <span>Active Executive Position</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-1">
                IT &amp; Software Head
              </h3>
              <p className="text-sm font-medium text-white/80">
                SBH Group of Hospital &bull; Raipur, Chhattisgarh, India
              </p>
            </div>

            {/* Live Tenure Badge */}
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-left md:text-right shrink-0">
              <span className="text-[11px] uppercase tracking-wider text-white/60 font-semibold block">Live Tenure (from 01 July 2025)</span>
              <span className="text-2xl font-serif font-bold text-[#ff8c6d]">{tenure}</span>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold">
              Key Responsibilities &amp; Operations
            </h4>
            <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-white/80 leading-relaxed">
              <p>&bull; 24/7 Hospital IT infrastructure management: Windows Server, Active Directory, LAN/Wi-Fi, Firewall, VPN, CCTV.</p>
              <p>&bull; Complete HMIS software operations, user role permissions, and departmental module coordination.</p>
              <p>&bull; Clinical workflow oversight across OPD, IPD, OT, Nursing, Laboratory, Radiology, and Pharmacy.</p>
              <p>&bull; Biometric attendance, HR administrative systems, and payroll calculation workflows.</p>
              <p>&bull; Software vendor management, challenge tracking, and third-party integration pipelines.</p>
              <p>&bull; Data management, daily automated backups, MIS dashboards, and executive reporting.</p>
            </div>
          </div>
        </div>

        {/* Previous Career Milestones */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-[32px] bg-white p-8 border border-black/5 shadow-md">
            <span className="text-xs font-mono text-[#e85429] font-semibold uppercase tracking-wider block mb-2">
              Nov 2023 — Apr 2024
            </span>
            <h4 className="text-2xl font-serif font-bold text-[#16221b] mb-1">IT Manager</h4>
            <p className="text-xs text-[#566c60] mb-4">Amrita Hospital &bull; Shahdol, Madhya Pradesh</p>
            <p className="text-xs sm:text-sm text-[#44584d] leading-relaxed">
              Managed IT infrastructure, networking, hardware procurement, workstation maintenance, and hospital operational systems across clinical units.
            </p>
          </div>

          <div className="rounded-[32px] bg-white p-8 border border-black/5 shadow-md">
            <span className="text-xs font-mono text-[#e85429] font-semibold uppercase tracking-wider block mb-2">
              Technology Solutions Provider
            </span>
            <h4 className="text-2xl font-serif font-bold text-[#16221b] mb-1">Owner &bull; NM iNfotech</h4>
            <p className="text-xs text-[#566c60] mb-4">Raipur, Chhattisgarh &bull; Serving India</p>
            <p className="text-xs sm:text-sm text-[#44584d] leading-relaxed">
              Delivering custom website and software development, business process automation, CCTV, networking infrastructure, and technical consulting.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

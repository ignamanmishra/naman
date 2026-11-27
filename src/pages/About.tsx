import React from 'react'
import { Code, Layers, Shield, Users, BarChart3, Settings, Brain, Download } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import jsPDF from 'jspdf'

export const About: React.FC = () => {
  const professionalAreas = [
    { title: 'Healthcare Technology', icon: <Shield size={18} className="text-[#e85429]" />, desc: 'HMIS, hospital workflows, clinical systems integration and medical technology management.' },
    { title: 'Enterprise IT Management', icon: <Layers size={18} className="text-[#e85429]" />, desc: 'IT infrastructure, server administration, networking, security and 24/7 system operations.' },
    { title: 'Software Development', icon: <Code size={18} className="text-[#e85429]" />, desc: 'Full stack development with React, TypeScript, Node.js, .NET Core, C#, and custom business applications.' },
    { title: 'AI Automation', icon: <Brain size={18} className="text-[#e85429]" />, desc: 'Claude AI, ChatGPT, Google Gemini, AI agents, MCP integrations and workflow automation.' },
    { title: 'Business Process Optimization', icon: <Settings size={18} className="text-[#e85429]" />, desc: 'Process analysis, automation design, workflow orchestration and operational efficiency.' },
    { title: 'System Integration', icon: <Users size={18} className="text-[#e85429]" />, desc: 'API integration, CRM, SMS, IVR, Tally and third-party system connectivity.' },
    { title: 'Digital Transformation', icon: <BarChart3 size={18} className="text-[#e85429]" />, desc: 'Digital strategy, technology roadmap, cloud adoption and business modernization.' },
    { title: 'Technical Leadership', icon: <Download size={18} className="text-[#e85429]" />, desc: 'IT team management, vendor coordination, technical strategy and operational oversight.' },
  ]

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeading
          label="ABOUT ME"
          title="Professional Profile & Journey"
          subtitle="Detailed overview of my professional background, experience, and technical leadership across hospital IT and business automation."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Main Biography Card */}
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
                <div className="relative group shrink-0">
                  {/* User Profile Photo */}
                  <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-3xl overflow-hidden border-2 border-white/25 shrink-0 bg-[#24332c] shadow-2xl relative">
                    <img
                      src="/assets/profile-premium.png"
                      alt="Naman Mishra"
                      className="w-full h-full object-cover object-top filter contrast-[1.03] transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        const target = e.currentTarget
                        if (target.src.indexOf('profile.webp') === -1) {
                          target.src = '/assets/profile.webp'
                        }
                      }}
                    />
                  </div>
                  {/* Verified Presence Pill */}
                  <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full bg-[#e85429] text-white text-[10px] font-semibold tracking-wide shadow-lg flex items-center gap-1.5 border border-white/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    <span>Verified Profile</span>
                  </div>
                </div>

                <div className="text-center sm:text-left">
                  <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-mono font-medium mb-2 border border-white/15">
                    Raipur, Chhattisgarh &bull; 10+ Years Experience
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-2">Naman Mishra</h3>
                  <p className="text-sm font-semibold text-[#ff8c6d] uppercase tracking-wider mb-4">
                    IT &amp; Software Head &bull; Full Stack Developer &bull; AI Automation Specialist
                  </p>
                  <p className="text-white/85 text-sm leading-relaxed mb-4">
                    Currently serving as <strong>IT &amp; Software Head at SBH Group of Hospital, Raipur</strong>, leading hospital-wide HMIS digital infrastructure, custom software development, and AI-driven automation. Recognized for architecting mission-critical systems across Raipur and Chhattisgarh.
                  </p>
                  <p className="text-white/80 text-sm leading-relaxed">
                    With over a decade of hands-on expertise spanning full stack web applications, server infrastructure, clinical technology, and AI agent workflows, I build resilient systems that empower organizations with calm, scalable efficiency.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="px-6 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white text-xs font-semibold shadow-md transition-all"
                >
                  Send Email Enquiry
                </a>
                <a
                  href="mailto:info@namanmishra.in"
                  className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium border border-white/15 transition-all"
                >
                  info@namanmishra.in
                </a>
              </div>
            </div>

            {/* Practice Areas Grid */}
            <div className="rounded-[36px] bg-white p-8 sm:p-10 shadow-md border border-black/5">
              <h4 className="text-2xl font-serif font-bold text-[#16221b] mb-6">Core Competencies</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {professionalAreas.map((area, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#edf2ee] border border-black/5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                      {area.icon}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-[#16221b] mb-1">{area.title}</h5>
                      <p className="text-xs text-[#566c60] leading-relaxed">{area.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Facts Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-[32px] bg-[#dce5df] p-8 border border-black/5 shadow-md">
              <h5 className="text-sm font-mono uppercase tracking-widest text-[#44584d] font-bold mb-4">
                Verified Quick Facts
              </h5>
              <ul className="space-y-4 text-sm text-[#16221b]">
                <li className="flex justify-between border-b border-[#c8d6ce] pb-2">
                  <span className="text-[#566c60]">Experience</span>
                  <span className="font-semibold">10+ Years</span>
                </li>
                <li className="flex justify-between border-b border-[#c8d6ce] pb-2">
                  <span className="text-[#566c60]">Certifications</span>
                  <span className="font-semibold">40+ Credentials</span>
                </li>
                <li className="flex justify-between border-b border-[#c8d6ce] pb-2">
                  <span className="text-[#566c60]">Current Role</span>
                  <span className="font-semibold">IT &amp; Software Head</span>
                </li>
                <li className="flex justify-between border-b border-[#c8d6ce] pb-2">
                  <span className="text-[#566c60]">Organization</span>
                  <span className="font-semibold">SBH Group of Hospital</span>
                </li>
                <li className="flex justify-between border-b border-[#c8d6ce] pb-2">
                  <span className="text-[#566c60]">Location</span>
                  <span className="font-semibold">Raipur, Chhattisgarh</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-[#566c60]">Brand</span>
                  <span className="font-semibold">NM iNfotech</span>
                </li>
              </ul>

              <div className="mt-8 pt-4">
                <button
                  onClick={generateCVPDF}
                  className="w-full py-3.5 rounded-full bg-[#1b2621] text-white hover:bg-black font-semibold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Download size={15} />
                  <span>Download CV Summary (PDF)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function generateCVPDF() {
  const doc = new jsPDF()
  const startDate = new Date(2025, 6, 1)
  const now = new Date()

  let y = now.getFullYear() - startDate.getFullYear()
  let m = now.getMonth() - startDate.getMonth()
  let d = now.getDate() - startDate.getDate()
  if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate() }
  if (m < 0) { y--; m += 12 }

  doc.setFillColor(27, 38, 33)
  doc.rect(0, 0, 210, 55, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(22)
  doc.setFont('helvetica', 'bold')
  doc.text('Naman Mishra', 20, 24)
  doc.setFontSize(11)
  doc.setTextColor(232, 84, 41)
  doc.text('IT & Software Head | Full Stack Developer | AI Automation Specialist', 20, 36)
  doc.setTextColor(200, 210, 205)
  doc.text('SBH Group of Hospital, Raipur, Chhattisgarh, India | info@namanmishra.in', 20, 46)

  doc.setTextColor(22, 34, 27)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Professional Summary', 20, 75)

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(`Current Tenure at SBH Group of Hospital: ${y}y ${m}m ${d}d (Joined 01 July 2025)`, 20, 88)
  doc.text('Total IT Experience: 10+ Years (Self-Reported)', 20, 96)
  doc.text('Verified Certifications: 40+ Professional Credentials', 20, 104)
  doc.text('Primary Contact Email: info@namanmishra.in', 20, 112)
  doc.text('Official Website: https://namanmishra.in/', 20, 120)

  doc.save(`Naman-Mishra-CV.pdf`)
}

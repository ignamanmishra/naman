import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Code, Layers, Shield, Users, BarChart3, Settings, Brain, Download } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import jsPDF from 'jspdf'

export const About: React.FC = () => {
  const location = useLocation()

  const professionalAreas = [
    { title: 'Healthcare Technology', icon: <Shield size={20} className="text-blue-400" />, desc: 'HMIS, hospital workflows, clinical systems integration and medical technology management.' },
    { title: 'Enterprise IT Management', icon: <Layers size={20} className="text-cyan-400" />, desc: 'IT infrastructure, server administration, networking, security and system operations.' },
    { title: 'Software Development', icon: <Code size={20} className="text-purple-400" />, desc: 'Full stack development with React, Node.js, .NET Core, C#, and custom business applications.' },
    { title: 'AI Automation', icon: <Brain size={20} className="text-pink-400" />, desc: 'Claude AI, ChatGPT, Google Gemini, AI agents, MCP integrations and workflow automation.' },
    { title: 'Business Process Optimization', icon: <Settings size={20} className="text-green-400" />, desc: 'Process analysis, automation design, workflow orchestration and operational efficiency.' },
    { title: 'System Integration', icon: <Users size={20} className="text-orange-400" />, desc: 'API integration, CRM, WhatsApp, SMS, IVR, Tally and third-party system connectivity.' },
    { title: 'Digital Transformation', icon: <BarChart3 size={20} className="text-indigo-400" />, desc: 'Digital strategy, technology roadmap, cloud adoption and business modernization.' },
    { title: 'Technical Leadership', icon: <Download size={20} className="text-emerald-400" />, desc: 'IT team management, vendor coordination, technical strategy and operational oversight.' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      key={location.pathname}
      className="min-h-screen relative overflow-hidden"
    >
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeading
          label="01 / ABOUT ME"
          title="Professional Profile & Journey"
          subtitle="Detailed overview of my professional background, experience, and technical expertise across IT and business automation."
        />

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 p-8 lg:p-12 backdrop-blur-xl shadow-2xl">
                <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                  <div className="lg:w-1/3">
                    <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,211,238,0.4)] overflow-hidden border-4 border-white/20">
                      <img src="/assets/profile-premium.png" alt="Naman Mishra Profile" className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white mb-3">Naman Mishra</h3>
                    <p className="text-cyan-400 font-semibold text-sm mb-4">IT &amp; Software Head | Full Stack Developer | AI Automation Specialist</p>
                    <p className="text-muted text-sm">SBH Group of Hospital, Raipur, Chhattisgarh</p>
                  </div>
                  <div className="lg:w-2/3">
                    <p className="text-muted text-lg leading-relaxed mb-6">
                      I am an IT and software professional, Full Stack Developer and AI Automation Specialist with 10+ years of experience
                      in technology, IT infrastructure, software development, healthcare information systems and business automation.
                    </p>
                    <p className="text-muted text-lg leading-relaxed mb-6">
                      Currently working as <strong className="text-white">IT &amp; Software Head at SBH Group of Hospital, Raipur</strong>,
                      I work across hospital IT operations, HMIS management, software development, system integration, digital
                      transformation, reporting automation and AI-driven workflows.
                    </p>
                    <p className="text-muted text-lg leading-relaxed">
                      My objective is to help businesses reduce manual work, improve operational efficiency, build their own technology
                      systems, automate repetitive processes and use AI to make better business decisions. I believe technology should
                      not simply support a business — it should help run, manage, measure and grow the business.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm shadow-xl">
                <h4 className="text-white font-display font-bold mb-6">Professional Areas</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {professionalAreas.map((area, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -4 }}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                        {area.icon}
                      </div>
                      <div>
                        <h5 className="text-white font-semibold mb-1">{area.title}</h5>
                        <p className="text-xs text-muted leading-relaxed">{area.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <a
                  href="https://wa.me/918989828902"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-center hover:from-green-400 hover:to-emerald-500 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                >
                  WhatsApp Me
                </a>
                <a
                  href="mailto:info@namanmishra.in"
                  className="flex-1 py-4 rounded-xl border border-white/20 bg-white/5 text-white font-semibold text-center hover:bg-white/10 transition-all"
                >
                  Email Me
                </a>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-midnight/70 to-purple-900/60 p-6 backdrop-blur">
                <h5 className="text-cyan-400 font-bold text-sm mb-3">Download CV</h5>
                <p className="text-muted text-sm mb-4">Get my complete professional CV with detailed experience and certifications.</p>
                <button
                  onClick={generateCVPDF}
                  className="w-full py-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 font-medium text-center hover:bg-cyan-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Download size={18} className="text-white" /> Download CV PDF
                </button>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <h5 className="text-white font-bold text-sm mb-4">Quick Facts</h5>
                <ul className="space-y-3">
                  <li className="flex justify-between text-sm">
                    <span className="text-muted">Experience</span>
                    <span className="text-white font-semibold">10+ Years</span>
                  </li>
                  <li className="flex justify-between text-sm">
                    <span className="text-muted">Certifications</span>
                    <span className="text-white font-semibold">40+ Credentials</span>
                  </li>
                  <li className="flex justify-between text-sm">
                    <span className="text-muted">Current Role</span>
                    <span className="text-white font-semibold">IT &amp; Software Head</span>
                  </li>
                  <li className="flex justify-between text-sm">
                    <span className="text-muted">Organization</span>
                    <span className="text-white font-semibold">SBH Group of Hospital</span>
                  </li>
                  <li className="flex justify-between text-sm">
                    <span className="text-muted">Location</span>
                    <span className="text-white font-semibold">Raipur, Chhattisgarh</span>
                  </li>
                  <li className="flex justify-between text-sm">
                    <span className="text-muted">Business</span>
                    <span className="text-white font-semibold">NM iNfotech</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function generateCVPDF() {
  const doc = new jsPDF()
  const startDate = new Date(2025, 6, 1) // 01 July 2025
  const now = new Date()

  // Calculate experience
  let y = now.getFullYear() - startDate.getFullYear()
  let m = now.getMonth() - startDate.getMonth()
  let d = now.getDate() - startDate.getDate()
  if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate() }
  if (m < 0) { y--; m += 12 }

  const currentDate = now.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  // Header
  doc.setFillColor(7, 19, 38) // Navy background
  doc.rect(0, 0, 210, 60, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(24)
  doc.setFont('helvetica', 'bold')
  doc.text('Naman Mishra', 20, 25)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(139, 92, 246) // Purple
  doc.text('IT & Software Head | Full Stack Developer | AI Automation Specialist', 20, 40)
  doc.setTextColor(169, 185, 210)
  doc.text('SBH Group of Hospital, Raipur, Chhattisgarh, India', 20, 52)

  // Experience counter
  doc.setFillColor(12, 28, 53)
  doc.rect(20, 70, 170, 30, 'F')
  doc.setTextColor(34, 211, 238) // Cyan
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text(`${y}y ${m}m ${d}d`, 25, 85)
  doc.setTextColor(169, 185, 210)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text('Experience Tenure', 70, 85)

  // Current date
  doc.setTextColor(169, 185, 210)
  doc.setFontSize(10)
  doc.text(`Generated on: ${currentDate}`, 20, 105)

  // Details section
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Professional Details', 20, 125)

  const details = [
    ['Current Role', 'IT & Software Head'],
    ['Organization', 'SBH Group of Hospital'],
    ['Location', 'Raipur, Chhattisgarh, India'],
    ['Experience', `10+ Years (${y}y ${m}m ${d}d from 01 July 2025)`],
    ['Certifications', '40+ Professional Certifications'],
    ['Business', 'NM iNfotech'],
  ]

  // Manual table drawing instead of autoTable
  let tableY = 135
  const rowHeight = 12
  const col1X = 20
  const col2X = 80
  const tableWidth = 170

  // Table header
  doc.setFillColor(34, 211, 238) // Cyan
  doc.setTextColor(7, 19, 38)
  doc.rect(col1X, tableY, tableWidth, rowHeight, 'F')
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  doc.text('Field', col1X + 5, tableY + 8)
  doc.text('Value', col2X + 5, tableY + 8)
  tableY += rowHeight

  // Table rows
  details.forEach(([field, value], index) => {
    const isEven = index % 2 === 0
    doc.setFillColor(isEven ? 12 : 16, isEven ? 28 : 32, isEven ? 53 : 64)
    doc.rect(col1X, tableY, tableWidth, rowHeight, 'F')
    doc.setTextColor(246, 246, 246)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(field, col1X + 5, tableY + 8)
    doc.text(value, col2X + 5, tableY + 8)
    tableY += rowHeight
  })

  // Footer
  const finalY = tableY + 20
  doc.setTextColor(169, 185, 210)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text('Generated by Naman Mishra Portfolio - namanmishra.in', 20, finalY)
  doc.text('IT & Software Head | Full Stack Developer | AI Automation Specialist', 20, finalY + 10)

  doc.save(`Naman-Mishra-CV-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}.pdf`)
}
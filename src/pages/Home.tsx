import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ProjectShowcaseSlider } from '../components/ui/ProjectShowcaseSlider'
import { LinkedInIcon, GitHubIcon, YouTubeIcon, InstagramIcon, FacebookIcon, XIcon } from '../components/ui/SocialIcons'

export const Home: React.FC = () => {
  const navigate = useNavigate()
  const [activeFeatureTab, setActiveFeatureTab] = useState(0)
  const [emailInput, setEmailInput] = useState('')

  const featureTabs = [
    {
      id: 0,
      label: 'System Architecture',
      title: 'Understand if your systems are ready for challenge or need restoration.',
      cardColor: 'bg-[#44584d]',
      tag: 'System Architecture',
      img: '/assets/showcase/slide-04.jpg',
      link: '/software-development',
      metrics: [
        { value: '99.98%', label: 'Infrastructure Uptime', sub: 'High-availability server nodes' },
        { value: '< 65ms', label: 'API Response Latency', sub: 'Low latency throughput' },
        { value: '256-bit', label: 'Security Grade', sub: 'Cryptographic encryption' },
        { value: '0%', label: 'Data Loss Rate', sub: 'Automated off-site vaults' },
      ],
      description: 'Resilient full-stack software and server topologies engineered for non-stop enterprise operations.',
    },
    {
      id: 1,
      label: 'AI & Automation',
      title: 'Learn how your workflows respond to daily demands and operational load.',
      cardColor: 'bg-[#e85429]',
      tag: 'AI & Automation',
      img: '/assets/showcase/slide-01.jpg',
      link: '/ai-automation',
      metrics: [
        { value: '85%', label: 'Manual Work Reduced', sub: 'Autonomous task execution' },
        { value: '24/7', label: 'Inquiry Routing', sub: 'Multi-agent orchestration' },
        { value: '10x', label: 'Document Parsing', sub: 'OCR & semantic extraction' },
        { value: '3.2s', label: 'Agent Response', sub: 'Real-time decision pipelines' },
      ],
      description: 'Autonomous Claude, Gemini, and DeepSeek agentic workflows eliminating manual data entry bottlenecks.',
    },
    {
      id: 2,
      label: 'Hospital HMIS',
      title: 'Clinical and hospital workflows evolve with your patient care capacity.',
      cardColor: 'bg-[#2b3c33]',
      tag: 'Hospital HMIS',
      img: '/assets/showcase/slide-02.jpg',
      link: '/healthcare-it',
      metrics: [
        { value: '500+', label: 'Daily OPD Tokens', sub: 'Queue & billing coordination' },
        { value: '100%', label: 'Pharmacy Telemetry', sub: 'Batch & expiry tracking' },
        { value: '< 2 min', label: 'Bed Allocation', sub: 'Real-time ward occupancy' },
        { value: 'Instant', label: 'LIS & PACS Delivery', sub: 'Automated report distribution' },
      ],
      description: 'End-to-end healthcare technology connecting front-desk, doctor consultation, pharmacy, and diagnostic labs.',
    },
    {
      id: 3,
      label: 'Process & HRMS',
      title: 'Biometric sync, payroll, and delegation operate without rigid manual friction.',
      cardColor: 'bg-[#3e5046]',
      tag: 'Process & HRMS',
      img: '/assets/showcase/slide-05.jpg',
      link: '/business-automation',
      metrics: [
        { value: '100+', label: 'Staff Synced', sub: 'Multi-location biometrics' },
        { value: '1-Click', label: 'Salary Generation', sub: 'Automated shift calculations' },
        { value: '0-Error', label: 'Payroll Compliance', sub: 'Strict overtime rules' },
        { value: '15+', label: 'Hardware Terminals', sub: 'LAN & cloud synchrony' },
      ],
      description: 'Automated workforce telemetry and attendance reconciliation eliminating spreadsheet friction.',
    },
    {
      id: 4,
      label: 'Digital Growth',
      title: 'Dominating search intent with structured schema and high local authority.',
      cardColor: 'bg-[#21352a]',
      tag: 'Digital Growth',
      img: '/assets/showcase/slide-06.jpg',
      link: '/digital-growth',
      metrics: [
        { value: 'Top 1', label: 'Local Search Dominance', sub: 'Raipur & central India' },
        { value: '4.8x', label: 'Organic Conversion Lift', sub: 'High-intent client capture' },
        { value: '100%', label: 'Schema Integration', sub: 'Rich snippets & Knowledge Graph' },
        { value: 'AEO / GEO', label: 'AI Overviews Ready', sub: 'Optimized for LLM search' },
      ],
      description: 'Technical SEO, Generative Engine Optimization, and verifiable Google knowledge graph positioning.',
    },
    {
      id: 5,
      label: 'Cloud & Security',
      title: 'Zero-trust network perimeters and redundant disaster recovery topologies.',
      cardColor: 'bg-[#1b2721]',
      tag: 'Cloud & Security',
      img: '/assets/showcase/slide-08.jpg',
      link: '/projects',
      metrics: [
        { value: 'Zero-Trust', label: 'Network Perimeter', sub: 'Site-to-site VPN encrypted' },
        { value: '3-2-1', label: 'Backup Standard', sub: 'Redundant off-site vaults' },
        { value: '100%', label: 'RAID Array Health', sub: 'Hardware level redundancy' },
        { value: '24/7', label: 'Security Logging', sub: 'Active Directory telemetry' },
      ],
      description: 'Enterprise server administration and cryptographic infrastructure proven across 10+ years of active duty.',
    },
  ]

  const handleQuickEmail = (e: React.FormEvent) => {
    e.preventDefault()
    if (emailInput.trim()) {
      navigate('/contact', { state: { workEmail: emailInput.trim() } })
    } else {
      navigate('/contact')
    }
  }

  return (
    <div className="min-h-screen bg-[#edf2ee] text-[#16221b] selection:bg-[#e85429]/20 selection:text-[#e85429] relative overflow-hidden">
      {/* Ambient background glow matching the video */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -bottom-20 -left-20 w-[550px] h-[550px] bg-[#e85429]/20 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 -right-20 w-[550px] h-[550px] bg-[#44584d]/15 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 space-y-16 sm:space-y-24">
        {/* ========================================================= */}
        {/* SECTION 1: HERO VIEWPORT CARD (Matching Video Frame 001/015) */}
        {/* ========================================================= */}
        <section className="relative rounded-[32px] sm:rounded-[44px] overflow-hidden bg-gradient-to-br from-[#e85429] via-[#8c523d] to-[#25372d] text-white p-8 sm:p-14 lg:p-16 shadow-2xl min-h-[580px] lg:min-h-[660px] flex flex-col justify-between">
          {/* Background technology architecture overlay with soft light sweep */}
          <div className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay">
            <img
              src="/assets/showcase/tech-core.jpg"
              alt="Systems Architecture"
              className="w-full h-full object-cover object-center filter blur-[0.5px]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b2721]/90 via-transparent to-black/20 pointer-events-none" />

          {/* Top Row: Pill Tag */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-medium tracking-wide">
              <span>SOMA &bull; Connected Systems Architecture</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-white/80 font-medium">
              <span>IT &bull; SOFTWARE &bull; AI</span>
            </div>
          </div>

          {/* Middle Row: Content & Floating Metric Pills */}
          <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-end my-auto py-8">
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal leading-[1.08] tracking-tight mb-6"
              >
                Train your business. <br />
                <span className="italic font-light opacity-95">Protect your operational pulse.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="text-white/85 text-base sm:text-lg max-w-xl leading-relaxed mb-8 font-light"
              >
                We design enterprise technology around human recovery and workflow resilience.
                Software should empower your operations, not punish them.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
              >
                <Link
                  to="/projects"
                  className="px-8 py-3.5 rounded-full bg-white text-[#16221b] hover:bg-white/90 font-semibold text-sm shadow-lg hover:scale-105 transition-all text-center"
                >
                  Explore Software Suite
                </Link>
                <Link
                  to="/about"
                  className="px-6 py-3.5 rounded-full bg-black/30 hover:bg-black/40 backdrop-blur-md border border-white/20 text-white font-medium text-sm transition-all text-center"
                >
                  View Profile &bull; 10+ Years Experience
                </Link>
              </motion.div>
            </div>

            {/* Right: Glass Metric Cards (Balanced 2-col on mobile, stacked on desktop) */}
            <div className="lg:col-span-5 flex flex-col gap-4 w-full lg:items-end justify-center">
              {/* Stat Cards Grid: 2-column on mobile, stacked on desktop */}
              <div className="grid grid-cols-2 gap-3 w-full sm:w-auto lg:flex lg:flex-col lg:items-end">
                {/* Stat 1 */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="p-4 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/25 w-full sm:w-44 shadow-xl"
                >
                  <div className="text-2xl sm:text-3xl font-serif font-bold text-white leading-none">40+</div>
                  <div className="text-[10px] sm:text-[11px] text-white/70 uppercase tracking-wider font-semibold mt-1">Credentials</div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] sm:text-[10px] text-white/90 font-medium">Verified Expertise</span>
                  </div>
                </motion.div>

                {/* Stat 2 */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="p-4 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/25 w-full sm:w-44 shadow-xl"
                >
                  <div className="text-2xl sm:text-3xl font-serif font-bold text-white leading-none">99.9%</div>
                  <div className="text-[10px] sm:text-[11px] text-white/70 uppercase tracking-wider font-semibold mt-1">Hospital Uptime</div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] sm:text-[10px] text-white/90 font-medium">24/7 Systems</span>
                  </div>
                </motion.div>
              </div>

              {/* Slider Bar Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="p-4 sm:p-5 rounded-2xl bg-black/40 backdrop-blur-2xl border border-white/20 w-full lg:max-w-xs shadow-2xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-white">System Flow &bull; Realtime</span>
                  <span className="text-[10px] text-white/70">24/7 Active</span>
                </div>
                {/* Minimal Intensity Slider */}
                <div className="w-full h-1 bg-white/20 rounded-full my-2.5 overflow-hidden relative">
                  <div className="absolute left-0 top-0 bottom-0 w-3/4 bg-gradient-to-r from-[#e85429] to-emerald-400 rounded-full" />
                </div>
                <div className="flex justify-between text-[10px] text-white/60 uppercase tracking-wider">
                  <span>Low Overhead</span>
                  <span>High Resilience</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom Floating Pill Navbar inside Hero Card (Matching Video Bottom Pill) */}
          <div className="relative z-10 pt-6 mt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6 text-xs text-white/80 font-medium">
              <Link to="/software-development" className="hover:text-white transition-colors">How it works</Link>
              <Link to="/ai-automation" className="hover:text-white transition-colors">Features</Link>
              <Link to="/about" className="hover:text-white transition-colors">About</Link>
              <Link to="/knowledge-hub" className="hover:text-white transition-colors">Knowledge Hub</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>

            <Link
              to="/projects"
              className="px-5 py-2 rounded-full bg-[#e85429] hover:bg-[#d43f16] text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5"
            >
              <span>Explore All Systems</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 2: 8-IMAGE SYSTEM & PROJECT SHOWCASE SLIDER */}
        {/* ========================================================= */}
        <ProjectShowcaseSlider />

        {/* ========================================================= */}
        {/* SECTION 3: FEATURES FOR BODY AND SOUL (Video Frames 004-008, 010) */}
        {/* ========================================================= */}
        <section className="py-8">
          <div className="text-center sm:text-left mb-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#16221b] tracking-tight">
              Features for your <br className="hidden sm:inline" />
              <span className="italic font-light">business and soul</span>
            </h2>
          </div>

          {/* Pill Tabs (Without 01, 02 numbers, Clean & Responsive) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar mb-6">
            {featureTabs.map((tab, idx) => (
              <button
                key={tab.id}
                onClick={() => setActiveFeatureTab(idx)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  activeFeatureTab === idx
                    ? 'bg-[#1b2621] text-white shadow-lg scale-105'
                    : 'bg-[#dce5df] text-[#44584d] hover:bg-white hover:text-[#16221b]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* DYNAMIC LIVE OPERATIONAL MATRIX (HUD) - Sleek, Compact, High-Density */}
          <motion.div
            key={activeFeatureTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mb-8 p-4 sm:p-5 rounded-2xl bg-[#1b2621] text-white shadow-xl border border-white/10 relative overflow-hidden"
          >
            {/* Background ambient lighting */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#e85429]/15 rounded-full blur-[80px] pointer-events-none" />

            {/* Matrix Header Row */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-3 pb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] uppercase tracking-wider font-mono text-[#ff8c6d] font-semibold">
                  Live Matrix &bull; {featureTabs[activeFeatureTab].label}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-white/60 font-mono">
                <span>Realtime Telemetry</span>
                <span className="text-emerald-400">&bull; Active</span>
              </div>
            </div>

            {/* 4 Dynamic Metric Tiles - Compact Grid */}
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
              {featureTabs[activeFeatureTab].metrics.map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="p-3 sm:p-3.5 rounded-xl bg-white/[0.08] backdrop-blur-md border border-white/10 hover:border-[#e85429]/50 transition-colors"
                >
                  <div className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight leading-none mb-1">
                    {m.value}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-semibold text-white/90 uppercase tracking-wider leading-tight mb-0.5">
                    {m.label}
                  </div>
                  <div className="text-[9px] text-white/60 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-emerald-400" />
                    <span className="truncate">{m.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Matrix Summary Bottom Bar - Compact */}
            <div className="relative z-10 mt-3 pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5 text-xs">
              <p className="text-white/75 text-[11px] max-w-xl font-light leading-snug">
                {featureTabs[activeFeatureTab].description}
              </p>
              <Link
                to={featureTabs[activeFeatureTab].link}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-[11px] shadow transition-all hover:scale-105"
              >
                <span>View Full Specs</span>
                <ArrowRight size={11} />
              </Link>
            </div>
          </motion.div>

          {/* Feature Cards Grid (Without 01, 02 Numbers, Interactive Sync) */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureTabs.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                whileHover={{ y: -6 }}
                onClick={() => setActiveFeatureTab(idx)}
                className={`p-6 sm:p-8 rounded-[28px] ${item.cardColor} text-white shadow-xl flex flex-col justify-between min-h-[360px] cursor-pointer transition-all ${
                  activeFeatureTab === idx ? 'ring-2 ring-[#e85429] shadow-2xl scale-[1.01]' : 'opacity-95'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] uppercase tracking-wider font-semibold opacity-75">
                      {item.tag}
                    </span>
                    {activeFeatureTab === idx && (
                      <span className="text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/20 font-mono font-bold">
                        ACTIVE HUD
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-normal leading-snug mb-6">
                    {item.title}
                  </h3>
                </div>

                <div className="pt-5 border-t border-white/15 flex items-center justify-between gap-4">
                  <Link
                    to={item.link}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white/95 hover:text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full border border-white/15 transition-all group"
                  >
                    <span>Explore Capability</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>

                  {/* High-Tech Topic Image */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-black/40 border border-white/25 shadow-xl shrink-0 group">
                    <img
                      src={item.img}
                      alt={item.tag}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION: PRODUCTION ENTERPRISE SOFTWARE PLATFORMS SPOTLIGHT */}
        {/* ========================================================= */}
        <section className="py-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#e85429] font-bold block mb-1">
                PRODUCTION-TESTED SOFTWARE SUITE
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#16221b] tracking-tight">
                Specialized Enterprise Platforms
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1b2621] text-white hover:bg-[#e85429] text-xs font-semibold shadow-md transition-all self-start sm:self-auto"
            >
              <span>Explore All 13+ Systems</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Checklist & Delegation Management',
                category: 'Operations & HR',
                metric: '100% Compliance',
                desc: 'Recurring SOPs, multi-tier escalation matrix & time-stamped proof-of-work.',
                accent: 'border-l-4 border-l-[#e85429]',
              },
              {
                title: 'Document & Subscription Manager',
                category: 'Compliance & Legal',
                metric: '0 Penalties',
                desc: 'Multi-stage expiry countdown (60/30/15 days) for statutory licenses & AMCs.',
                accent: 'border-l-4 border-l-[#2b3c33]',
              },
              {
                title: 'HR-FMS & Biometric Payroll',
                category: 'Workforce Telemetry',
                metric: '90% Time Saved',
                desc: 'Live biometric sync, automated shift roster allocation & 1-click salary.',
                accent: 'border-l-4 border-l-[#44584d]',
              },
              {
                title: 'Hospital HMIS & Clinical Platform',
                category: 'Healthcare IT',
                metric: '99.9% Uptime',
                desc: 'Token OPD, bed telemetry, pharmacy POS & diagnostic lab distribution.',
                accent: 'border-l-4 border-l-[#2a6f50]',
              },
            ].map((p, pIdx) => (
              <Link
                key={pIdx}
                to="/projects"
                className={`p-5 rounded-2xl bg-white border border-black/5 ${p.accent} shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#566c60] font-semibold">
                      {p.category}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#e85429] bg-[#e85429]/10 px-2 py-0.5 rounded-full">
                      {p.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-serif font-bold text-[#16221b] group-hover:text-[#e85429] transition-colors leading-snug mb-2">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#566c60] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-black/5 flex items-center gap-1.5 text-[11px] font-semibold text-[#16221b] group-hover:text-[#e85429]">
                  <span>System Specs</span>
                  <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 4: CONVERSION VIEWPORT CARD (Video Frame 012) */}
        {/* ========================================================= */}
        <section className="relative rounded-[32px] sm:rounded-[44px] overflow-hidden bg-gradient-to-br from-[#2f4237] via-[#213027] to-[#16221b] text-white p-8 sm:p-14 lg:p-16 shadow-2xl min-h-[460px] flex flex-col justify-between">
          {/* Ambient warm light in corner */}
          <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-[#e85429]/30 rounded-full blur-[120px] pointer-events-none" />

          {/* Top Brand Tag */}
          <div className="relative z-10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold">
              CONNECTED ARCHITECTURE &bull; NAMAN MISHRA
            </span>
          </div>

          {/* Center Message & Form (Matching Frame 012: "Your body is always communicating...") */}
          <div className="relative z-10 max-w-3xl my-8">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-normal leading-[1.12] tracking-tight mb-8">
              Your business is always communicating. <br />
              <span className="italic font-light text-white/90">Connected systems help you listen.</span>
            </h2>

            {/* Glass pill form input with embedded terracotta button */}
            <form onSubmit={handleQuickEmail} className="max-w-md">
              <div className="flex items-center p-1.5 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl">
                <input
                  type="email"
                  placeholder="Enter work email..."
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-5 py-2.5 bg-transparent text-white placeholder:text-white/50 text-xs sm:text-sm focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 px-6 py-2.5 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white text-xs font-semibold shadow-md hover:scale-105 transition-all"
                >
                  Discuss System
                </button>
              </div>
            </form>
          </div>

          {/* Bottom Social Pills in White (Matching Video Frame 012) */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
            <p className="text-xs text-white/60">
              Raipur, Chhattisgarh &bull; info@namanmishra.in
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ignamanmishra/', icon: <LinkedInIcon size={14} /> },
                { name: 'GitHub', url: 'https://github.com/ignamanmishra', icon: <GitHubIcon size={14} /> },
                { name: 'Instagram', url: 'https://www.instagram.com/ignamanmishra/', icon: <InstagramIcon size={14} /> },
                { name: 'YouTube', url: 'https://www.youtube.com/@ignamanmishra', icon: <YouTubeIcon size={14} /> },
                { name: 'Facebook', url: 'https://www.facebook.com/ignamanmishra', icon: <FacebookIcon size={14} /> },
                { name: 'X', url: 'https://x.com/ignamanmishra', icon: <XIcon size={13} /> },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#16221b] text-xs font-semibold shadow-sm hover:scale-105 hover:bg-[#e85429] hover:text-white transition-all"
                  aria-label={s.name}
                >
                  {s.icon}
                  <span className="hidden sm:inline">{s.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

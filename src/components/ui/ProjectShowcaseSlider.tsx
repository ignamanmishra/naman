import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ArrowUpRight, Sparkles } from 'lucide-react'

interface SlideItem {
  id: number
  title: string
  category: string
  description: string
  image: string
  link: string
  accent: string
  locationBadge: string
}

const slides: SlideItem[] = [
  {
    id: 1,
    title: 'Agentic AI Workflow & Intelligence Pipelines',
    category: 'AI Automations',
    description: 'Autonomous customer intake, Claude & Gemini powered routing, automated data synthesis, and CRM synchronization reducing manual friction.',
    image: '/assets/showcase/slide-01.jpg',
    link: '/ai-automation',
    accent: '#e85429',
    locationBadge: 'Enterprise AI Pipeline',
  },
  {
    id: 2,
    title: 'Hospital HMIS & Clinical Operations Management',
    category: 'Healthcare Technology',
    description: 'Centralized patient intake, automated bed occupancy coordination, pharmacy billing, and lab report delivery across hospital wings in Raipur, Chhattisgarh.',
    image: '/assets/showcase/slide-02.jpg',
    link: '/healthcare-it',
    accent: '#2a6f50',
    locationBadge: 'Raipur &bull; SBH Hospital',
  },
  {
    id: 3,
    title: 'Mission-Critical Server & Network Infrastructure',
    category: 'Enterprise IT',
    description: 'Windows Server, high-availability domain controllers, Active Directory, automated off-site backups, and firewall security for non-stop facility uptime.',
    image: '/assets/showcase/slide-03.jpg',
    link: '/software-development',
    accent: '#e85429',
    locationBadge: '24/7 Redundant Topology',
  },
  {
    id: 4,
    title: 'Custom Full Stack Software & Web Engineering',
    category: 'Software Development',
    description: 'React, TypeScript, Node.js, and C# web platforms tailored to specialized enterprise and commercial requirements across Chhattisgarh & Madhya Pradesh.',
    image: '/assets/showcase/slide-04.jpg',
    link: '/software-development',
    accent: '#44584d',
    locationBadge: 'Custom Project Build',
  },
  {
    id: 5,
    title: 'Biometric Attendance & HRMS Sync Architecture',
    category: 'Business Automation',
    description: 'Real-time multi-location biometric machine sync, automated OT calculations, leave tracking, and payroll reconciliation for 100+ shift staff.',
    image: '/assets/showcase/slide-05.jpg',
    link: '/business-automation',
    accent: '#e85429',
    locationBadge: 'Automated HRMS',
  },
  {
    id: 6,
    title: 'Technical Search Architecture & Digital Growth Analytics',
    category: 'Digital Growth',
    description: 'Google Rich Snippet optimization, Generative Engine Optimization (GEO/AEO), high-intent local Raipur search visibility, and conversion-focused telemetry.',
    image: '/assets/showcase/slide-06.jpg',
    link: '/digital-growth',
    accent: '#2a6f50',
    locationBadge: 'Raipur SEO & Search',
  },
  {
    id: 7,
    title: 'Multi-Department Coordination & Connected Clinical Flow',
    category: 'Connected Systems',
    description: 'Bridging front-desk, doctor consultation, billing, diagnostic labs, and pharmacy inventory into one coherent, low-friction operating rhythm.',
    image: '/assets/showcase/slide-07.jpg',
    link: '/healthcare-it',
    accent: '#e85429',
    locationBadge: 'Clinical Workflow Sync',
  },
  {
    id: 8,
    title: 'Enterprise Cybersecurity & Cloud Vault Architecture',
    category: 'Cloud Engineering',
    description: 'Data encryption in transit and at rest, multi-branch site-to-site VPNs, and disaster recovery architectures proven over 10+ years of active duty.',
    image: '/assets/showcase/slide-08.jpg',
    link: '/projects',
    accent: '#44584d',
    locationBadge: 'Cryptographic Security',
  },
  {
    id: 9,
    title: 'Enterprise Technology Core & Architecture Visual',
    category: 'Architecture Leadership',
    description: 'Unified digital foundation connecting server nodes, microservices, cloud APIs, and automated telemetry for resilient enterprise scaling.',
    image: '/assets/showcase/slide-09.jpg',
    link: '/about',
    accent: '#e85429',
    locationBadge: 'System Foundation',
  },
  {
    id: 10,
    title: 'Custom API Integrations & Middleware Development',
    category: 'Software Engineering',
    description: 'Seamless data bridges connecting legacy databases, Tally ERP, payment gateways, SMS/WhatsApp engines, and cloud databases.',
    image: '/assets/showcase/slide-10.jpg',
    link: '/software-development',
    accent: '#2a6f50',
    locationBadge: 'API Ecosystem',
  },
  {
    id: 11,
    title: 'High-Intent Local Search & Semantic Brand Authority',
    category: 'Digital Growth',
    description: 'Dominating local Raipur search results, Google Maps citations, schema graphs, and verified knowledge panels across central India.',
    image: '/assets/showcase/slide-11.jpg',
    link: '/digital-growth',
    accent: '#e85429',
    locationBadge: 'Raipur Top Ranking',
  },
  {
    id: 12,
    title: 'Multi-Shift Workforce & Roster Telemetry',
    category: 'HRMS Technology',
    description: 'Automated shift rotations, attendance logs, overtime threshold monitors, and zero-error salary reports synced with local biometric hardware.',
    image: '/assets/showcase/slide-12.jpg',
    link: '/business-automation',
    accent: '#44584d',
    locationBadge: 'Workforce Telemetry',
  },
]

export const ProjectShowcaseSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const touchEndX = useRef<number | null>(null)

  // Auto-play interval
  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [isPaused])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  // Touch swipe handling for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return
    const distance = touchStartX.current - touchEndX.current
    if (distance > 50) {
      nextSlide()
    } else if (distance < -50) {
      prevSlide()
    }
    touchStartX.current = null
    touchEndX.current = null
  }

  const current = slides[currentIndex]

  return (
    <section
      className="py-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Systems and Project Showcase"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e85429]/10 text-[#e85429] text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles size={12} />
            <span>Systems &amp; Architecture Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#16221b] tracking-tight">
            Engineered for calm, <br className="hidden sm:inline" />
            <span className="italic font-light">proven in production</span>
          </h2>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center gap-3">
          <div className="text-xs font-mono font-semibold text-[#566c60] px-3 py-1.5 rounded-full bg-white border border-black/5 shadow-sm">
            {currentIndex + 1 < 10 ? `0${currentIndex + 1}` : currentIndex + 1} / {slides.length}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full bg-white hover:bg-[#edf2ee] border border-black/5 text-[#16221b] flex items-center justify-center shadow-sm transition-all focus:outline-none"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full bg-[#1b2621] hover:bg-[#2c3d35] text-white flex items-center justify-center shadow-md transition-all focus:outline-none"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Slide Card */}
      <div className="relative rounded-[36px] bg-white border border-black/5 shadow-xl overflow-hidden">
        <div className="grid lg:grid-cols-12 min-h-[380px] sm:min-h-[440px]">
          {/* Visual Preview Half */}
          <div className="lg:col-span-7 relative bg-[#dce5df] overflow-hidden flex items-center justify-center p-4 sm:p-8">
            <div className="relative w-full h-full max-h-[340px] rounded-2xl overflow-hidden shadow-2xl border border-black/10 group">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* In-image badge */}
              <div className="absolute top-4 left-4">
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold text-white shadow-md backdrop-blur-md"
                  style={{ backgroundColor: `${current.accent}dd` }}
                >
                  {current.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                <span className="font-mono bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md">
                  {current.locationBadge}
                </span>
                <span className="bg-white/20 px-2.5 py-1 rounded-full backdrop-blur-md font-medium">
                  Active Production System
                </span>
              </div>
            </div>
          </div>

          {/* Description & CTA Half */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-white">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#e85429]" />
                <span className="text-xs uppercase tracking-widest font-mono text-[#566c60] font-semibold">
                  Slide {currentIndex + 1} of {slides.length}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#16221b] leading-tight">
                {current.title}
              </h3>

              <p className="text-sm text-[#44584d] leading-relaxed font-light">
                {current.description}
              </p>
            </div>

            <div className="pt-8 border-t border-black/5 mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={current.link}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1b2621] hover:bg-[#2a3c33] text-white text-xs font-semibold shadow-md transition-all hover:gap-3"
              >
                <span>Explore Solution</span>
                <ArrowUpRight size={14} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#edf2ee] hover:bg-[#e1e9e3] text-[#16221b] text-xs font-semibold border border-black/5 transition-all"
              >
                <span>Request Details</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Thumbnail Dots */}
      <div className="flex items-center justify-center gap-1.5 mt-6 flex-wrap px-4">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Jump to slide ${idx + 1}`}
            className={`transition-all rounded-full ${
              currentIndex === idx
                ? 'w-7 h-2 bg-[#e85429]'
                : 'w-2 h-2 bg-black/15 hover:bg-black/30'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

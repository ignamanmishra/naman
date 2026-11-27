import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, BarChart3, Globe, Sparkles } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const DigitalGrowth: React.FC = () => {
  const pillars = [
    {
      title: 'Technical SEO & Crawlability',
      icon: <Globe size={22} className="text-[#e85429]" />,
      desc: 'Building websites that search bots can index flawlessly: clean semantic HTML5, fast Core Web Vitals, JSON-LD Schema markup, optimized robots.txt, and canonical hierarchy.',
    },
    {
      title: 'Local SEO & Google Business Profile',
      icon: <MapPin size={22} className="text-[#e85429]" />,
      desc: 'Targeting local search visibility across Raipur, Chhattisgarh, and Madhya Pradesh through complete GBP profiles, localized keyword strategies, and citation consistency.',
    },
    {
      title: 'Generative Engine Optimization (GEO & AEO)',
      icon: <Sparkles size={22} className="text-[#e85429]" />,
      desc: 'Optimizing content architecture and factual clarity so AI search engines (ChatGPT Search, Perplexity, Google Gemini, Claude) cite your brand as a reliable authority.',
    },
    {
      title: 'GA4, Search Console & Analytics',
      icon: <BarChart3 size={22} className="text-[#e85429]" />,
      desc: 'Setting up rigorous tracking infrastructure with Google Tag Manager, custom conversion events, engagement funnels, and executive performance dashboards.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeading
          label="SEARCH & DISCOVERABILITY"
          title="Digital Growth & Search Engineering"
          subtitle="Combining technical web performance, Local SEO, Generative Engine Optimization (GEO/AEO), and actionable analytics."
        />

        {/* Hero Card */}
        <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold block mb-3">
              Search Discoverability Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-4 leading-tight">
              Engineering visibility for modern search engines and AI assistants.
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8 font-light">
              Beyond traditional 10-blue-link Google results, prospective clients and patients now ask conversational AI engines like ChatGPT, Gemini, and Perplexity for recommendations. I ensure your digital footprint is technically sound, locally visible, and machine-interpretable.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-xs shadow-md transition-all"
              >
                Inquire About Digital Growth
              </Link>
            </div>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="p-8 rounded-[32px] bg-white border border-black/5 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#edf2ee] border border-black/5 flex items-center justify-center mb-6">
                  {pillar.icon}
                </div>
                <h4 className="text-xl font-serif font-bold text-[#16221b] mb-3">{pillar.title}</h4>
                <p className="text-xs text-[#566c60] leading-relaxed">{pillar.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

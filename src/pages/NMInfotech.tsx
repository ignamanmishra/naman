import React from 'react'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const NMInfotech: React.FC = () => {
  const services = [
    'IT Hardware and Software Support',
    'Custom Website & Software Development',
    'IT Infrastructure & Active Directory',
    'CCTV, Networking & Perimeter Security',
    'AI Workflow Automation & Agent Integration',
    'Hospital Technology & HMIS Support',
    'HRMS and Biometric Attendance Sync',
    'CRM, Lead & Communication Integration',
    'Technical SEO & Local Search Presence',
    'Technical Architecture Consulting',
  ]

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <SectionHeading
          label="BUSINESS BRAND"
          title="NM iNfotech &bull; IT Services & Solutions"
          subtitle="Your technology partner for software engineering, AI workflow automation, healthcare IT, and digital transformation."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#e85429] flex items-center justify-center text-white font-serif font-bold text-2xl shadow-lg">
                  NM
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">NM iNfotech</h3>
                  <p className="text-xs text-[#ff8c6d] font-semibold uppercase tracking-wider">
                    IT Services &amp; Solutions &bull; Raipur, Chhattisgarh
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6 font-light">
                Positioned around custom software, AI-enabled workflows, system integration, business process automation, and infrastructure resilience.
              </p>

              <div className="pt-6 border-t border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold mb-4">
                  Delivered Service Capabilities
                </h4>
                <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-white/85">
                  {services.map((s, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#e85429] shrink-0" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[32px] bg-white p-8 border border-black/5 shadow-md text-center">
              <h4 className="text-2xl font-serif font-bold text-[#16221b] mb-2">Connect With NM iNfotech</h4>
              <p className="text-xs text-[#566c60] mb-6 max-w-md mx-auto">
                Discuss your software architecture, hospital information system, or workflow automation requirement.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-xs shadow-md transition-all"
              >
                <span>Request Consultation by Email</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-[32px] bg-[#dce5df] p-8 border border-black/5 shadow-md">
              <h5 className="text-xs font-mono uppercase tracking-widest text-[#44584d] font-bold mb-4">
                Contact &amp; Coverage
              </h5>
              <div className="space-y-4 text-xs sm:text-sm text-[#16221b]">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#566c60] block font-semibold">Email</span>
                  <a href="mailto:info@namanmishra.in" className="font-semibold underline">info@namanmishra.in</a>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#566c60] block font-semibold">Headquarters</span>
                  <p className="font-semibold">Raipur, Chhattisgarh, India</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#566c60] block font-semibold">Service Regions</span>
                  <p className="text-[#44584d]">Chhattisgarh, Madhya Pradesh, Pan-India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

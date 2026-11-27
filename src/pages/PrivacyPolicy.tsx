import React from 'react'
import { Shield, Mail, Lock, CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <SectionHeading
          label="PRIVACY & GOVERNANCE"
          title="Privacy Policy"
          subtitle="Commitment to data minimization, privacy protection, and secure communication for visitors to namanmishra.in."
        />

        <div className="rounded-[36px] bg-white p-8 sm:p-12 shadow-md border border-black/5 space-y-6 text-[#16221b] text-sm leading-relaxed">
          <section>
            <h3 className="text-xl font-serif font-bold text-[#16221b] mb-2 flex items-center gap-2">
              <Shield size={18} className="text-[#e85429]" />
              <span>1. Overview &amp; Data Controller</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#566c60]">
              This website (<strong>namanmishra.in</strong>) is owned and operated by Naman Mishra, operating under NM iNfotech in Raipur, Chhattisgarh, India. This Privacy Policy outlines what information is collected, how it is handled, and your rights regarding your data.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-serif font-bold text-[#16221b] mb-2 flex items-center gap-2">
              <Mail size={18} className="text-[#e85429]" />
              <span>2. Contact Information Collected &amp; Purpose</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#566c60] mb-2">
              We exclusively collect personal information that you intentionally and voluntarily provide through our website contact form or direct email correspondence: Full Name, Work Email Address, Company Name, City / Location, and Project Requirements.
            </p>
            <p className="text-xs sm:text-sm text-[#566c60]">
              This information is used strictly to evaluate your technical inquiry, verify system requirements, and respond to your communication. We do not sell, rent, monetize, or trade your contact information with any marketing brokers or third parties.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-serif font-bold text-[#16221b] mb-2 flex items-center gap-2">
              <Lock size={18} className="text-[#e85429]" />
              <span>3. Data Storage &amp; Security Architecture</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#566c60]">
              All submissions are processed through secure, encrypted TLS/HTTPS connections. Serverless endpoints sanitize inputs against cross-site scripting (XSS) and injection vulnerabilities before dispatching transactional notifications. API keys are maintained exclusively in secure server-side environment variables and are never bundled in client-side code.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-serif font-bold text-[#16221b] mb-2 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-[#e85429]" />
              <span>4. Direct Inquiries &amp; Rights</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#566c60]">
              You have the right to request deletion or review of any email records you have submitted to us. Contact: <a href="mailto:info@namanmishra.in" className="text-[#e85429] underline font-medium">info@namanmishra.in</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

import React from 'react'
import { Link } from 'react-router-dom'
import { Home as HomeIcon, Mail, ArrowLeft, AlertTriangle } from 'lucide-react'

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#edf2ee] text-[#16221b] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-3xl w-full">
        {/* Main Error Box with Editorial Luxury Design */}
        <div className="rounded-[36px] bg-white border border-black/5 shadow-2xl overflow-hidden p-8 sm:p-12 md:p-16">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* 404 Visual Graphic */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-[#edf2ee] rounded-3xl border border-black/5">
              <div className="w-48 h-48 sm:w-56 sm:h-56 relative flex items-center justify-center">
                <img
                  src="/assets/error/404.png"
                  alt="404 Page Not Found"
                  className="w-full h-full object-contain filter drop-shadow-md"
                  onError={(e) => {
                    const target = e.currentTarget
                    if (target.src.indexOf('01.png') === -1) {
                      target.src = '/assets/error/01.png'
                    }
                  }}
                />
              </div>
              <span className="mt-4 px-3 py-1 rounded-full bg-white text-xs font-mono font-semibold text-[#e85429] border border-black/5 shadow-sm">
                HTTP 404
              </span>
            </div>

            {/* Error Message & Clear Navigation */}
            <div className="md:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e85429]/10 text-[#e85429] text-xs font-semibold">
                <AlertTriangle size={14} />
                <span>Page Not Found</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#16221b] tracking-tight">
                Page Not Located
              </h1>

              <p className="text-base font-medium text-[#44584d] leading-relaxed">
                The address you requested does not exist or has been restructured.
              </p>

              <p className="text-xs sm:text-sm text-[#566c60] leading-relaxed">
                You might have clicked an outdated link, or the content has been consolidated into our primary technology sections. You can return to the overview or consult directly via email.
              </p>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1b2621] hover:bg-[#283831] text-white text-xs font-semibold shadow-md transition-all"
                >
                  <HomeIcon size={14} />
                  <span>Return to Homepage</span>
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white text-xs font-semibold shadow-md transition-all"
                >
                  <Mail size={14} />
                  <span>Send Email Enquiry</span>
                </Link>

                <button
                  onClick={() => window.history.back()}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-black/5 hover:bg-black/10 text-[#16221b] text-xs font-medium transition-all"
                >
                  <ArrowLeft size={14} />
                  <span>Go Back</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Directory Links */}
        <div className="mt-8 text-center text-xs text-[#566c60] space-y-2">
          <p>Explore our active capability hubs:</p>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-[#16221b]">
            <Link to="/software-development" className="hover:text-[#e85429] underline">Software Development</Link>
            <Link to="/ai-automation" className="hover:text-[#e85429] underline">AI Automation</Link>
            <Link to="/healthcare-it" className="hover:text-[#e85429] underline">Healthcare IT</Link>
            <Link to="/about" className="hover:text-[#e85429] underline">About Naman Mishra</Link>
            <Link to="/contact" className="hover:text-[#e85429] underline">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
export default NotFound

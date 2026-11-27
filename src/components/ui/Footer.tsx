import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { LinkedInIcon, GitHubIcon, YouTubeIcon, InstagramIcon, FacebookIcon, XIcon } from './SocialIcons'

export const Footer: React.FC = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#1b2621] text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-white/10 relative overflow-hidden">
      {/* Ambient warm light in corner */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#e85429]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src="/assets/favicon.svg"
                alt="Naman Mishra Logo"
                className="w-10 h-10 rounded-full shadow-sm group-hover:scale-105 transition-transform object-cover"
              />
              <div>
                <span className="text-xl font-serif font-bold text-white block leading-tight">
                  Naman Mishra
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#ff8c6d]">
                  IT &amp; Software Head &bull; Raipur
                </span>
              </div>
            </Link>
            <p className="text-white/75 text-sm max-w-sm font-light leading-relaxed">
              IT &amp; Software Head at SBH Group of Hospital, Raipur. Designing connected technology systems that help businesses work smarter and operate with resilience.
            </p>
            <div className="pt-2">
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs text-white/80 border border-white/15">
                Raipur, Chhattisgarh &bull; Serving India
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/" className="hover:text-white transition-colors">Overview</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Me</Link></li>
              <li><Link to="/experience" className="hover:text-white transition-colors">Career &amp; Tenure</Link></li>
              <li><Link to="/skills" className="hover:text-white transition-colors">Skills &amp; Capabilities</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects &amp; Case Studies</Link></li>
              <li><Link to="/certifications" className="hover:text-white transition-colors">Credentials</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/ai-automation" className="hover:text-white transition-colors">AI &amp; Workflow Automation</Link></li>
              <li><Link to="/software-development" className="hover:text-white transition-colors">Custom Software Dev</Link></li>
              <li><Link to="/healthcare-it" className="hover:text-white transition-colors">Healthcare IT &amp; HMIS</Link></li>
              <li><Link to="/business-automation" className="hover:text-white transition-colors">HRMS &amp; Process Sync</Link></li>
              <li><Link to="/digital-growth" className="hover:text-white transition-colors">Search &amp; Digital Growth</Link></li>
              <li><Link to="/knowledge-hub" className="hover:text-white transition-colors">Knowledge Hub</Link></li>
            </ul>
          </div>

          {/* Contact (Strictly Email) */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold mb-4">
              Inquiries
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="text-[#e85429] mt-0.5 shrink-0" />
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-white/50 block font-semibold">Primary Contact</span>
                  <a href="mailto:info@namanmishra.in" className="text-white hover:underline font-medium">
                    info@namanmishra.in
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#e85429] mt-0.5 shrink-0" />
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-white/50 block font-semibold">Location</span>
                  <span className="text-white/80">Raipur, Chhattisgarh, India</span>
                </div>
              </li>
              <li className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white text-xs font-semibold shadow-md transition-all"
                >
                  <span>Send Email Enquiry</span>
                  <ArrowUpRight size={13} />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Social Media Icons */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>&copy; {year} Naman Mishra &bull; NM iNfotech. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors mr-2">Privacy Policy</Link>
            
            <a
              href="https://www.linkedin.com/in/ignamanmishra/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#e85429] text-white flex items-center justify-center transition-all"
            >
              <LinkedInIcon size={14} />
            </a>
            <a
              href="https://github.com/ignamanmishra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#e85429] text-white flex items-center justify-center transition-all"
            >
              <GitHubIcon size={14} />
            </a>
            <a
              href="https://www.instagram.com/ignamanmishra/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#e85429] text-white flex items-center justify-center transition-all"
            >
              <InstagramIcon size={14} />
            </a>
            <a
              href="https://www.youtube.com/@ignamanmishra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Channel"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#e85429] text-white flex items-center justify-center transition-all"
            >
              <YouTubeIcon size={14} />
            </a>
            <a
              href="https://www.facebook.com/ignamanmishra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Page"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#e85429] text-white flex items-center justify-center transition-all"
            >
              <FacebookIcon size={14} />
            </a>
            <a
              href="https://x.com/ignamanmishra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X Profile"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#e85429] text-white flex items-center justify-center transition-all"
            >
              <XIcon size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

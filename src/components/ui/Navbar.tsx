import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Mail, ArrowUpRight } from 'lucide-react'

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const isActive = (href: string) => location.pathname === href

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const navLinks = [
    { label: 'Overview', href: '/' },
    { label: 'Features', href: '/ai-automation' },
    { label: 'Software', href: '/software-development' },
    { label: 'Healthcare IT', href: '/healthcare-it' },
    { label: 'About', href: '/about' },
    { label: 'Knowledge', href: '/knowledge-hub' },
  ]

  return (
    <>
      {/* Top Floating Glass Header */}
      <header className="sticky top-4 z-50 w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-none">
        <div className="flex items-center justify-between pointer-events-auto">
          {/* Brand Logo with Official Logo Image */}
          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-xl border border-white/60 shadow-sm hover:bg-white/90 transition-all group"
          >
            <img
              src="/assets/favicon.svg"
              alt="Naman Mishra Logo"
              className="w-8 h-8 rounded-full shadow-sm group-hover:scale-105 transition-transform object-cover"
            />
            <span className="text-base font-serif font-bold text-[#16221b] tracking-tight leading-none pr-1">
              Naman Mishra
            </span>
          </Link>

          {/* Desktop Capsule Menu (matching video floating capsule style) */}
          <nav className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full bg-[#1b2621]/80 backdrop-blur-2xl border border-white/15 text-white shadow-xl">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-white text-[#16221b] shadow-sm font-semibold'
                    : 'text-white/75 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              to="/contact"
              className="ml-2 inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white text-xs font-semibold shadow-md hover:scale-105 transition-all"
            >
              <span>Contact by Email</span>
              <ArrowUpRight size={14} />
            </Link>
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              to="/contact"
              className="px-3.5 py-1.5 rounded-full bg-[#e85429] text-white text-xs font-semibold shadow-sm"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-full bg-white/80 backdrop-blur-xl border border-white/60 text-[#16221b] shadow-sm focus:outline-none"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Modern Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#16221b]/98 backdrop-blur-2xl px-6 py-24 flex flex-col justify-between overflow-y-auto md:hidden"
          >
            <div className="space-y-6 max-w-sm mx-auto w-full">
              <p className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d]">
                Menu &bull; Navigation
              </p>
              <div className="space-y-3">
                {[
                  { label: 'Overview', href: '/' },
                  { label: 'AI & Workflow Automation', href: '/ai-automation' },
                  { label: 'Custom Software Development', href: '/software-development' },
                  { label: 'Healthcare IT & HMIS', href: '/healthcare-it' },
                  { label: 'Business Process & HRMS', href: '/business-automation' },
                  { label: 'Digital Growth & SEO', href: '/digital-growth' },
                  { label: 'Professional Profile & Journey', href: '/about' },
                  { label: 'Career History & Tenure', href: '/experience' },
                  { label: 'Projects & Systems Delivered', href: '/projects' },
                  { label: 'Credentials & Certifications', href: '/certifications' },
                  { label: 'Knowledge Hub & AI Tools', href: '/knowledge-hub' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2.5 text-lg font-serif transition-colors ${
                      isActive(item.href)
                        ? 'text-[#ff7754] font-semibold'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 max-w-sm mx-auto w-full space-y-3">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full py-4 rounded-full bg-[#e85429] text-white font-semibold text-center text-sm shadow-lg flex items-center justify-center gap-2"
              >
                <Mail size={16} />
                <span>Send Email Enquiry</span>
              </Link>
              <p className="text-center text-xs text-white/50">
                Direct: <a href="mailto:info@namanmishra.in" className="text-white underline">info@namanmishra.in</a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

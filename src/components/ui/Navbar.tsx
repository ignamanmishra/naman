import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems } from '../../data/navItems'

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const isActive = (href: string) => location.pathname === href

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#071326]/90 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-500 via-red-500 to-purple-600 flex items-center justify-center shadow-[0_0_25px_rgba(249,115,22,0.5)] border-2 border-white/20 overflow-hidden">
              <img src="/assets/logo.svg" alt="NM Logo" className="w-8 h-8 object-contain p-1" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold text-white tracking-tight whitespace-nowrap">Naman Mishra</span>
              <span className="text-xs font-semibold tracking-wider text-orange-400">IT • SOFTWARE • AI</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {navItems.filter((item) => item.label !== 'Contact').map((item) => (
              <Link key={item.href} to={item.href} className={`text-sm font-medium px-3 py-2 rounded-xl transition-all duration-200 ${isActive(item.href) ? 'bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'text-white/70 hover:text-white hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link to="/contact" className="px-5 py-2 rounded-xl bg-gradient-to-r from-orange-500 via-red-500 to-purple-600 text-white font-bold text-sm shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:scale-105 transition-all duration-300 whitespace-nowrap" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </div>

          <button className="md:hidden text-white p-3 rounded-lg hover:bg-white/10 transition-all duration-200 flex items-center justify-center" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden border-t border-white/10 bg-[#071326]/95 backdrop-blur-lg">
            <div className="px-4 py-6 space-y-3">
              {navItems.filter((item) => item.label !== 'Contact').map((item) => (
                <Link key={item.href} to={item.href} onClick={() => setIsOpen(false)} className={`block text-left py-3.5 text-sm font-medium rounded-xl transition-colors ${isActive(item.href) ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white hover:bg-white/5'}`}>{item.label}</Link>
              ))}
              <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-left py-4 text-center rounded-xl bg-gradient-to-r from-orange-500 via-red-500 to-purple-600 text-white font-semibold shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:scale-105 transition-all duration-300">Contact Me</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Zap } from 'lucide-react'

export const Footer: React.FC = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-navy/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center">
                <Zap size={20} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-display font-bold text-white tracking-tight">Naman Mishra</span>
                <span className="text-xs text-cyan-300 font-medium">IT • SOFTWARE • AI</span>
              </div>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              IT &amp; Software Head | Full Stack Developer | AI Automation Specialist<br />
              Building intelligent businesses through technology, software &amp; AI.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-muted hover:text-cyan-400 transition-colors text-sm">Home</Link></li>
              <li><Link to="/about" className="text-muted hover:text-cyan-400 transition-colors text-sm">About Me</Link></li>
              <li><Link to="/experience" className="text-muted hover:text-cyan-400 transition-colors text-sm">Experience</Link></li>
              <li><Link to="/skills" className="text-muted hover:text-cyan-400 transition-colors text-sm">Skills</Link></li>
              <li><Link to="/ai" className="text-muted hover:text-cyan-400 transition-colors text-sm">AI Automation</Link></li>
              <li><Link to="/projects" className="text-muted hover:text-cyan-400 transition-colors text-sm">Projects</Link></li>
              <li><Link to="/certifications" className="text-muted hover:text-cyan-400 transition-colors text-sm">Certifications</Link></li>
              <li><Link to="/contact" className="text-muted hover:text-cyan-400 transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted text-sm">
                <Mail size={16} className="text-cyan-400" />
                <span>info@namanmishra.in</span>
              </li>
              <li className="flex items-center gap-3 text-muted text-sm">
                <Phone size={16} className="text-cyan-400" />
                <span>+91 89898 28902</span>
              </li>
              <li className="flex items-center gap-3 text-muted text-sm">
                <MapPin size={16} className="text-cyan-400" />
                <span>Raipur, Chhattisgarh, India</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">NM iNfotech</h4>
            <ul className="space-y-3">
              <li className="text-muted text-sm">IT Services &amp; Solutions</li>
              <li className="text-muted text-sm">Custom Software Development</li>
              <li className="text-muted text-sm">AI Automation</li>
              <li className="text-muted text-sm">Healthcare Technology</li>
              <li className="text-muted text-sm">Digital Marketing</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted text-sm">
            © {year} Naman Mishra. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="https://www.instagram.com/ignamanmishra/" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-cyan-400 transition-colors text-sm">Instagram</a>
            <a href="https://www.facebook.com/ignamanmishra" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-cyan-400 transition-colors text-sm">Facebook</a>
            <a href="https://www.youtube.com/@ignamanmishra" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-cyan-400 transition-colors text-sm">YouTube</a>
            <a href="https://www.linkedin.com/in/ignamanmishra/" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-cyan-400 transition-colors text-sm">LinkedIn</a>
            <a href="https://github.com/ignamanmishra" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-cyan-400 transition-colors text-sm">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
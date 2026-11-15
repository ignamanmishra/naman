import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/ui/Navbar'
import { Footer } from './components/ui/Footer'
import { PageTransition } from './components/ui/PageTransition'

import { Home } from './pages/Home'
import { About } from './pages/About'
import { Experience } from './pages/Experience'
import { Skills } from './pages/Skills'
import { AI } from './pages/AI'
import { Projects } from './pages/Projects'
import { Business } from './pages/Business'
import { Healthcare } from './pages/Healthcare'
import { DigitalMarketing } from './pages/DigitalMarketing'
import { Certifications } from './pages/Certifications'
import { NMInfotech } from './pages/NMInfotech'
import { Contact } from './pages/Contact'

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen">
        <Navbar />
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/ai" element={<AI />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/business" element={<Business />} />
            <Route path="/healthcare" element={<Healthcare />} />
            <Route path="/digital-marketing" element={<DigitalMarketing />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/nminfotech" element={<NMInfotech />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </PageTransition>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
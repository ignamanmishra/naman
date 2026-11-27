import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Navbar } from './components/ui/Navbar'
import { Footer } from './components/ui/Footer'
import { PageTransition } from './components/ui/PageTransition'
import { EntranceLoader } from './components/ui/EntranceLoader'
import { AIChatbot } from './components/ui/AIChatbot'

// Lazy loaded pages for optimal bundle splitting and fast initial load
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })))
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })))
const Experience = lazy(() => import('./pages/Experience').then(m => ({ default: m.Experience })))
const Skills = lazy(() => import('./pages/Skills').then(m => ({ default: m.Skills })))
const Projects = lazy(() => import('./pages/Projects').then(m => ({ default: m.Projects })))
const Certifications = lazy(() => import('./pages/Certifications').then(m => ({ default: m.Certifications })))
const NMInfotech = lazy(() => import('./pages/NMInfotech').then(m => ({ default: m.NMInfotech })))
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })))
const ThankYou = lazy(() => import('./pages/ThankYou').then(m => ({ default: m.ThankYou })))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })))

// Specialized Solutions & Knowledge Pages
const AIAutomation = lazy(() => import('./pages/AIAutomation').then(m => ({ default: m.AIAutomation })))
const SoftwareDevelopment = lazy(() => import('./pages/SoftwareDevelopment').then(m => ({ default: m.SoftwareDevelopment })))
const HealthcareIT = lazy(() => import('./pages/HealthcareIT').then(m => ({ default: m.HealthcareIT })))
const BusinessAutomation = lazy(() => import('./pages/BusinessAutomation').then(m => ({ default: m.BusinessAutomation })))
const DigitalGrowth = lazy(() => import('./pages/DigitalGrowth').then(m => ({ default: m.DigitalGrowth })))
const KnowledgeHub = lazy(() => import('./pages/KnowledgeHub').then(m => ({ default: m.KnowledgeHub })))
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })))

// Automatically scroll to top on route navigation
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function PageFallback() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#edf2ee]">
      <div className="w-8 h-8 rounded-full border-2 border-[#e85429] border-t-transparent animate-spin" />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <EntranceLoader />
      <div className="relative min-h-screen bg-[#edf2ee] text-[#16221b] flex flex-col justify-between selection:bg-[#e85429]/20 selection:text-[#e85429]">
        <Navbar />
        <main className="flex-grow">
          <PageTransition>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                {/* Core Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/certifications" element={<Certifications />} />
                <Route path="/nminfotech" element={<NMInfotech />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/thank-you" element={<ThankYou />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />

                {/* Specialized Solutions Pages & Aliases */}
                <Route path="/ai-automation" element={<AIAutomation />} />
                <Route path="/ai" element={<AIAutomation />} />

                <Route path="/software-development" element={<SoftwareDevelopment />} />

                <Route path="/healthcare-it" element={<HealthcareIT />} />
                <Route path="/healthcare" element={<HealthcareIT />} />

                <Route path="/business-automation" element={<BusinessAutomation />} />
                <Route path="/business" element={<BusinessAutomation />} />

                <Route path="/digital-growth" element={<DigitalGrowth />} />
                <Route path="/digital-marketing" element={<DigitalGrowth />} />

                {/* Knowledge Hub */}
                <Route path="/knowledge-hub" element={<KnowledgeHub />} />

                {/* 404 & Specialized Error Handlers */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </PageTransition>
        </main>
        <AIChatbot />
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App

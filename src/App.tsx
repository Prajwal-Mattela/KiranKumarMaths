import './index.css'
import { useEffect } from 'react'
import { BrowserRouter, useLocation, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import SEO from './components/SEO'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ProgramsSection from './components/ProgramsSection'
import LearningCoverageSection from './components/LearningCoverageSection'
import ResultsSection from './components/ResultsSection'
import TestimonialsSection from './components/TestimonialsSection'
import BookingSection from './components/BookingSection'
import FAQSection from './components/FAQSection'
import FinalCTASection from './components/FinalCTASection'
import Footer from './components/Footer'

function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname
    let id = ''
    
    if (path === '/about') id = 'about'
    else if (path === '/programs') id = 'programs'
    else if (path === '/learning-coverage') id = 'coverage'
    else if (path === '/results') id = 'results'
    else if (path === '/contact' || path === '/booking') id = 'booking'
    else if (path === '/faq') id = 'faq'
    else if (location.hash) id = location.hash.replace('#', '')

    if (id) {
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 80)
      }
    } else if (path === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.pathname, location.hash])

  return null
}

function PageSEO() {
  const location = useLocation()
  const path = location.pathname
  
  let title = 'Unlock Your Mathematical Potential'
  let desc = 'Premium personalized mathematics tutoring by Kiran Kumar. Build confidence, master concepts, achieve results.'
  
  if (path === '/about') {
    title = 'About Kiran Kumar | Expert Mathematics Tutor'
    desc = 'Learn about Kiran Kumar\'s unique teaching methodology that focuses on true understanding rather than memorization.'
  } else if (path === '/programs') {
    title = 'Mathematics Programs & Tutoring Services'
    desc = 'Discover tailored math programs for Grade 6-12, CBSE, ICSE, and intermediate students.'
  } else if (path === '/learning-coverage') {
    title = 'Curriculum & Learning Coverage'
    desc = 'Comprehensive coverage of algebra, geometry, calculus, and competitive exam preparation.'
  } else if (path === '/results') {
    title = 'Student Results & Success Stories'
    desc = 'See the proven results and academic excellence achieved by students of Kiran Kumar Mathematics.'
  } else if (path === '/contact' || path === '/booking') {
    title = 'Contact & Book a Free Trial'
    desc = 'Get in touch with Kiran Kumar to schedule a personalized mathematics tutoring session.'
  } else if (path === '/faq') {
    title = 'Frequently Asked Questions'
    desc = 'Find answers to common questions about our mathematics tutoring methodology, schedules, and pricing.'
  }

  return <SEO title={title} description={desc} canonicalUrl={path === '/' ? '' : path} />
}

function MainContent() {
  return (
    <div style={{ background: '#FFFFFF', overflowX: 'clip' }}>
      <PageSEO />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <LearningCoverageSection />
      <ResultsSection />
      <TestimonialsSection />
      <BookingSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route path="*" element={<MainContent />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  )
}

export default App

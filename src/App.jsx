import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Marketplace from './pages/Marketplace'
import BarberProfile from './pages/BarberProfile'
import Explore from './pages/Explore'
import BarberDashboard from './pages/BarberDashboard'
import BarberServices from './pages/BarberServices'
import About from './pages/About'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import TermsOfService from './pages/TermsOfService'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TrustSafety from './pages/TrustSafety'
import Careers from './pages/Careers'
import Blog from './pages/Blog'
import BarberLanding from './pages/BarberLanding'
import BarberFeatures from './pages/BarberFeatures'
import BackToTop from './components/BackToTop'
import AnimatedPage from './components/AnimatedPage'
import ScrollToTop from './components/ScrollToTop'

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Main Public Routes */}
        <Route path="/" element={<AnimatedPage><Navbar /><Marketplace /><Footer /></AnimatedPage>} />
        <Route path="/explore" element={<AnimatedPage><Navbar /><Explore /><Footer /></AnimatedPage>} />
        <Route path="/about" element={<AnimatedPage><Navbar /><About /><Footer /></AnimatedPage>} />
        <Route path="/faq" element={<AnimatedPage><Navbar /><FAQ /><Footer /></AnimatedPage>} />
        <Route path="/contact" element={<AnimatedPage><Navbar /><Contact /><Footer /></AnimatedPage>} />
        <Route path="/terms" element={<AnimatedPage><Navbar /><TermsOfService /><Footer /></AnimatedPage>} />
        <Route path="/privacy" element={<AnimatedPage><Navbar /><PrivacyPolicy /><Footer /></AnimatedPage>} />
        <Route path="/safety" element={<AnimatedPage><Navbar /><TrustSafety /><Footer /></AnimatedPage>} />
        <Route path="/careers" element={<AnimatedPage><Navbar /><Careers /><Footer /></AnimatedPage>} />
        <Route path="/blog" element={<AnimatedPage><Navbar /><Blog /><Footer /></AnimatedPage>} />
        <Route path="/business" element={<AnimatedPage><BarberLanding /></AnimatedPage>} />
        <Route path="/business/features" element={<AnimatedPage><BarberFeatures /></AnimatedPage>} />
        <Route path="/barber/:id" element={<AnimatedPage><Navbar /><BarberProfile /><Footer /></AnimatedPage>} />
        
        {/* Dashboard Routes (No main Navbar/Footer) */}
        <Route path="/dashboard" element={<AnimatedPage><BarberDashboard /></AnimatedPage>} />
        <Route path="/dashboard/services" element={<AnimatedPage><BarberServices /></AnimatedPage>} />
        <Route path="/dashboard/appointments" element={<AnimatedPage><BarberDashboard /></AnimatedPage>} />
        <Route path="/dashboard/customers" element={<AnimatedPage><BarberDashboard /></AnimatedPage>} />
        <Route path="/dashboard/payments" element={<AnimatedPage><BarberDashboard /></AnimatedPage>} />
        <Route path="/dashboard/settings" element={<AnimatedPage><BarberDashboard /></AnimatedPage>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <AnimatedRoutes />
        <BackToTop />
      </div>
    </Router>
  )
}

export default App

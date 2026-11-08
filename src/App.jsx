import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Marketplace from './pages/Marketplace'
import BarberProfile from './pages/BarberProfile'
import Explore from './pages/Explore'
import About from './pages/About'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import TermsOfService from './pages/TermsOfService'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TrustSafety from './pages/TrustSafety'
import Careers from './pages/Careers'
import Blog from './pages/Blog'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import ForgotPassword from './pages/ForgotPassword'
import BackToTop from './components/BackToTop'
import AnimatedPage from './components/AnimatedPage'
import ScrollToTop from './components/ScrollToTop'

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Main Customer Marketplace Routes */}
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
        <Route path="/barber/:id" element={<AnimatedPage><Navbar /><BarberProfile /><Footer /></AnimatedPage>} />

        {/* ── Centralized Authentication Routes ─────────────────────── */}
        <Route path="/login" element={<AnimatedPage><Login /></AnimatedPage>} />
        <Route path="/signup" element={<AnimatedPage><SignUp /></AnimatedPage>} />
        <Route path="/forgot-password" element={<AnimatedPage><ForgotPassword /></AnimatedPage>} />

        {/* Compatibility Aliases */}
        <Route path="/business/login" element={<AnimatedPage><Login /></AnimatedPage>} />
        <Route path="/business/signup" element={<AnimatedPage><SignUp /></AnimatedPage>} />
        <Route path="/business/forgot-password" element={<AnimatedPage><ForgotPassword /></AnimatedPage>} />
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

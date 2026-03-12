import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const BarberNavbar = ({ onJoinWaitlist }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', to: '/business/features' },
    { name: 'Pricing', href: '/business#pricing' },
    { name: 'Showcase', href: '/business#showcase' },
    { name: 'Testimonials', href: '/business#testimonials' }
  ];

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-100 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/business" className="flex items-center gap-2 text-primary group">
          <span className="material-symbols-outlined text-3xl font-bold transform group-hover:rotate-12 transition-transform">content_cut</span>
          <span className={`text-xl font-bold tracking-tighter transition-colors duration-300 ${scrolled ? 'text-slate-900' : 'text-white'}`}>
            TrimFlow 
            <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full ml-1 transition-colors duration-300 ${scrolled ? 'bg-primary/10 text-primary' : 'bg-white/10 text-white'}`}>
              Pro
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            link.to ? (
              <Link 
                key={link.name} 
                to={link.to}
                className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${scrolled ? 'text-slate-600 hover:text-primary' : 'text-white/70 hover:text-white'}`}
              >
                {link.name}
              </Link>
            ) : (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${scrolled ? 'text-slate-600 hover:text-primary' : 'text-white/70 hover:text-white'}`}
              >
                {link.name}
              </a>
            )
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          {/* <button className={`text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-xl transition-all duration-300 ${scrolled ? 'text-slate-900 hover:bg-slate-50' : 'text-white hover:bg-white/10'}`}>
            Login
          </button> */}
          <button 
            onClick={onJoinWaitlist}
            className="bg-primary text-white text-[10px] font-bold uppercase tracking-[0.2em] px-8 py-4 rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-primary/20"
          >
            Join Waitlist
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden size-10 flex items-center justify-center transition-colors duration-300 ${scrolled ? 'text-slate-900' : 'text-white'}`}
        >
          <span className="material-symbols-outlined text-2xl">{isOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                link.to ? (
                  <Link 
                    key={link.name} 
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-bold uppercase tracking-widest text-slate-900"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-bold uppercase tracking-widest text-slate-900"
                  >
                    {link.name}
                  </a>
                )
              ))}
              <hr className="border-slate-100" />
              <div className="flex flex-col gap-3">
                {/* <button className="w-full py-4 text-sm font-bold uppercase tracking-widest text-slate-900 bg-slate-50 rounded-2xl">
                  Login
                </button> */}
                <button 
                  onClick={() => { setIsOpen(false); onJoinWaitlist(); }}
                  className="w-full py-4 text-sm font-bold uppercase tracking-widest text-white bg-primary rounded-2xl"
                >
                  Join Waitlist
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default BarberNavbar;

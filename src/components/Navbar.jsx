import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between lg:grid lg:grid-cols-3 px-6 py-4">
          {/* Left: Logo */}
          <div className="flex items-center">
            <Link className="flex items-center gap-2 text-primary group" to="/">
              <span className="material-symbols-outlined text-3xl font-bold transform group-hover:rotate-12 transition-transform">content_cut</span>
              <span className="text-xl font-bold tracking-tighter text-slate-900">TrimFlow</span>
            </Link>
          </div>

          {/* Center: Navigation - only show on desktop */}
          <nav className="hidden lg:flex items-center justify-center gap-10">
            <Link className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-700 hover:text-primary transition-colors" to="/">Home</Link>
            <Link className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-700 hover:text-primary transition-colors" to="/explore">Explore</Link>
            <Link className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-700 hover:text-primary transition-colors" to="/about">About</Link>
            <Link className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-700 hover:text-primary transition-colors" to="/blog">Blog</Link>
            <Link className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-700 hover:text-primary transition-colors" to="/faq">FAQ</Link>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-4">
            <div className="hidden lg:flex items-center gap-4">
              <button className="text-[11px] font-bold uppercase tracking-widest text-slate-900 px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                Sign In
              </button>
              <Link to="/business" target="_blank" rel="noopener noreferrer">
                <button className="bg-primary text-white text-[10px] font-bold uppercase tracking-[0.2em] px-8 py-3 rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0">
                  List your business
                </button>
              </Link>
            </div>
            
            {/* Hamburger Menu Button */}
            <button 
              className="lg:hidden p-2 text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsOpen(true)}
            >
              <span className="material-symbols-outlined text-3xl">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-0 z-[999] bg-white"
          >
            <div className="flex flex-col h-full bg-white">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <Link className="flex items-center gap-2 text-primary group" to="/" onClick={() => setIsOpen(false)}>
                  <span className="material-symbols-outlined text-3xl font-bold">content_cut</span>
                  <span className="text-xl font-bold tracking-tighter text-slate-900">TrimFlow</span>
                </Link>
                <button 
                  className="p-2 text-slate-900 hover:bg-slate-100 rounded-xl transition-colors bg-slate-50"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="material-symbols-outlined text-3xl font-bold">close</span>
                </button>
              </div>

              <div className="flex flex-col h-full px-6 py-12 bg-white overflow-y-auto">
                <nav className="flex flex-col gap-8 mb-12">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Explore', path: '/explore' },
                  { name: 'About', path: '/about' },
                  { name: 'Blog', path: '/blog' },
                  { name: 'FAQ', path: '/faq' }
                ].map((item, idx) => (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 + 0.2 }}
                    key={item.name}
                  >
                    <Link 
                      className="text-2xl font-bold text-slate-900 hover:text-primary transition-colors" 
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-auto space-y-4 pb-12"
                >
                  <button className="w-full text-center font-bold text-slate-900 py-5 rounded-2xl hover:bg-slate-50 transition-colors border-2 border-slate-100">
                    Sign In
                  </button>
                  <Link to="/business" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                    <button className="w-full bg-primary text-white font-bold py-5 rounded-2xl shadow-2xl shadow-primary/30 active:scale-95 transition-all text-lg">
                      List your business
                    </button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

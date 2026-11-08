import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const businessUrl = import.meta.env.VITE_BUSINESS_URL || 'http://localhost:5174';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#E5EAF2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Left: Brand Wordmark */}
          <div className="flex items-center">
            <Link className="flex items-center gap-2 text-primary group" to="/">
              <span className="material-symbols-outlined text-2xl font-bold transition-transform group-hover:rotate-12 text-primary">
                content_cut
              </span>
              <span className="text-2xl font-bold tracking-tight text-navy">
                Kuttly
              </span>
            </Link>
          </div>

          {/* Center: Navigation - desktop */}
          <nav className="hidden lg:flex items-center justify-center gap-8">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-3">
            <div className="hidden lg:flex items-center gap-3">
              <Link to="/login">
                <button className="text-[14px] font-medium text-slate-700 px-4 py-2 rounded-xl hover:bg-slate-50 transition-colors">
                  Sign in
                </button>
              </Link>
              <a href={businessUrl}>
                <button className="bg-primary hover:bg-[#1048bc] text-white text-[14px] font-semibold px-5 py-2.5 rounded-xl transition-all shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0">
                  List your business
                </button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              aria-label="Toggle menu"
              className="lg:hidden p-2 text-navy hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-200"
              onClick={() => setIsOpen(true)}
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-[999] bg-navy/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl flex flex-col h-full"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5EAF2]">
                <Link
                  className="flex items-center gap-2 text-primary"
                  to="/"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="material-symbols-outlined text-2xl font-bold">content_cut</span>
                  <span className="text-xl font-bold tracking-tight text-navy">Kuttly</span>
                </Link>
                <button
                  aria-label="Close menu"
                  className="p-2 text-slate-600 hover:text-navy hover:bg-slate-100 rounded-xl transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="material-symbols-outlined text-2xl">close</span>
                </button>
              </div>

              <div className="flex flex-col flex-1 px-6 py-8 overflow-y-auto">
                <nav className="flex flex-col gap-5 mb-8">
                  {navLinks.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg font-semibold transition-colors py-1 ${
                        location.pathname === item.path
                          ? 'text-primary'
                          : 'text-slate-800 hover:text-primary'
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto space-y-3 pt-6 border-t border-[#E5EAF2]">
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block"
                  >
                    <button className="w-full text-center font-medium text-slate-800 py-3 rounded-xl hover:bg-slate-50 transition-colors border border-[#E5EAF2]">
                      Sign in
                    </button>
                  </Link>
                  <a
                    href={businessUrl}
                    className="block"
                  >
                    <button className="w-full bg-primary hover:bg-[#1048bc] text-white font-semibold py-3.5 rounded-xl shadow-md transition-all text-center">
                      List your business
                    </button>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const sidebarItems = [
  { name: 'Overview', icon: 'dashboard', path: '/dashboard' },
  { name: 'Appointments', icon: 'calendar_month', path: '/dashboard/appointments' },
  { name: 'Services', icon: 'content_cut', path: '/dashboard/services' },
  { name: 'Customers', icon: 'group', path: '/dashboard/customers' },
  { name: 'Payments', icon: 'payments', path: '/dashboard/payments' },
  { name: 'Settings', icon: 'settings', path: '/dashboard/settings' },
];

const DashboardSidebar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (isMobile = false) => (
    <>
      {/* Brand Section */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
        <Link 
          className="flex items-center gap-2.5 text-white group px-1" 
          to="/"
          onClick={() => isMobile && setMobileOpen(false)}
        >
          <span className="material-symbols-outlined text-2xl font-bold bg-primary text-white p-1.5 rounded-xl transition-transform group-hover:rotate-12">
            content_cut
          </span>
          <div>
            <span className="text-xl font-bold tracking-tight text-white font-heading">
              Kuttly
            </span>
            <span className="text-[10px] bg-primary/20 text-primary-light px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider ml-1.5">
              Business
            </span>
          </div>
        </Link>
        {isMobile && (
          <button
            onClick={() => setMobileOpen(false)}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Close navigation menu"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        )}
      </div>

      {/* Navigation List */}
      <nav className="flex-1 space-y-1.5">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Management
        </p>
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => isMobile && setMobileOpen(false)}
              className={`flex items-center gap-3.5 px-3.5 py-3 rounded-xl font-medium text-sm transition-all ${
                isActive 
                  ? 'bg-primary text-white shadow-sm font-semibold' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined text-xl">
                {item.icon}
              </span>
              <span>{item.name}</span>
              {isActive && (
                <span className="ml-auto size-1.5 rounded-full bg-white animate-pulse"></span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Link to Customer Marketplace */}
      <div className="pt-4 border-t border-white/10 mb-4">
        <Link
          to="/"
          onClick={() => isMobile && setMobileOpen(false)}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-all"
        >
          <span className="material-symbols-outlined text-lg text-primary">storefront</span>
          <span>View Customer Marketplace</span>
        </Link>
      </div>

      {/* Profile Card */}
      <div className="pt-4 border-t border-white/10">
        <Link 
          to="/dashboard/settings"
          onClick={() => isMobile && setMobileOpen(false)}
          className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 group hover:border-white/15 transition-all"
        >
          <div className="size-10 rounded-xl overflow-hidden bg-primary shrink-0">
            <img 
              src="/images/hero-barber.png" 
              className="w-full h-full object-cover"
              alt="Shop avatar"
            />
          </div>
          <div className="overflow-hidden flex-1">
            <p className="text-white font-semibold text-sm truncate font-heading">The Fade Room</p>
            <p className="text-slate-400 text-xs truncate">Lekki Phase 1</p>
          </div>
          <span className="material-symbols-outlined text-slate-400 text-lg group-hover:text-white transition-colors">
            tune
          </span>
        </Link>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Top Header (Screens < lg) */}
      <header className="lg:hidden sticky top-0 z-40 bg-navy text-white px-5 py-3 flex items-center justify-between border-b border-white/10 shadow-sm w-full">
        <Link className="flex items-center gap-2" to="/">
          <span className="material-symbols-outlined text-xl font-bold bg-primary text-white p-1 rounded-lg">
            content_cut
          </span>
          <span className="text-lg font-bold tracking-tight text-white font-heading">
            Kuttly
          </span>
          <span className="text-[10px] bg-primary/20 text-primary-light px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
            Business
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link 
            to="/barber/1" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xs text-slate-300 hover:text-white bg-white/10 px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">visibility</span>
            <span className="hidden sm:inline">Shop</span>
          </Link>
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1.5 text-white hover:bg-white/10 rounded-xl transition-colors flex items-center justify-center"
            aria-label="Open dashboard navigation"
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer (Slide in from left) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-navy/60 backdrop-blur-sm"
            />

            {/* Slide-out Drawer Panel */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-72 max-w-[85vw] bg-navy h-full flex flex-col pt-6 pb-6 px-5 border-r border-slate-800 shadow-2xl z-10 overflow-y-auto"
            >
              {navContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Desktop Sticky Sidebar (Screens >= lg) */}
      <aside className="hidden lg:flex w-64 xl:w-72 bg-navy min-h-screen sticky top-0 flex-col pt-8 pb-6 px-5 border-r border-slate-800 shrink-0">
        {navContent(false)}
      </aside>
    </>
  );
};

export default DashboardSidebar;
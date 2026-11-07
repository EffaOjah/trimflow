import React from 'react';
import { Link, useLocation } from 'react-router-dom';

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

  return (
    <aside className="w-64 sm:w-72 bg-navy min-h-screen sticky top-0 flex flex-col pt-8 pb-6 px-5 border-r border-slate-800">
      {/* Brand */}
      <Link className="flex items-center gap-2.5 text-white group mb-10 px-2" to="/">
        <span className="material-symbols-outlined text-2xl font-bold bg-primary text-white p-2 rounded-xl">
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

      {/* Navigation */}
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

      {/* Back to Marketplace Link */}
      <div className="pt-4 border-t border-white/10 mb-4">
        <Link
          to="/"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-all"
        >
          <span className="material-symbols-outlined text-lg text-primary">storefront</span>
          <span>View Customer Marketplace</span>
        </Link>
      </div>

      {/* Profile Card */}
      <div className="pt-4 border-t border-white/10">
        <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 group hover:border-white/15 transition-all cursor-pointer">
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
            expand_more
          </span>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
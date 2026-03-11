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
    <aside className="w-72 bg-slate-900 h-screen sticky top-0 flex flex-col pt-10 pb-6 px-6 overflow-y-auto">
      {/* Logo */}
      <Link className="flex items-center gap-2 text-white group mb-12 px-2" to="/">
        <span className="material-symbols-outlined text-3xl font-bold bg-primary p-2 rounded-xl">content_cut</span>
        <span className="text-xl font-bold tracking-tighter">TrimFlow</span>
        <span className="text-[10px] bg-primary/20 text-primary-light px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ml-1">Pro</span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold text-sm transition-all ${
                isActive 
                  ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className={`material-symbols-outlined text-xl ${isActive ? 'fill-1' : ''}`} style={isActive ? { fontVariationSettings: '"FILL" 1' } : {}}>
                {item.icon}
              </span>
              {item.name}
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Profile Card */}
      <div className="mt-auto pt-8 border-t border-white/10">
        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 group hover:border-white/20 transition-all cursor-pointer">
          <div className="size-10 rounded-xl overflow-hidden bg-primary shadow-lg ring-2 ring-white/10">
            <img 
              src="https://images.unsplash.com/photo-1599351431247-f132f83f0c18?auto=format&fit=crop&q=80&w=100" 
              className="w-full h-full object-cover"
              alt="Barber"
            />
          </div>
          <div className="overflow-hidden">
            <p className="text-white font-bold text-sm truncate">The Fade Room</p>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Admin</p>
          </div>
          <span className="material-symbols-outlined text-slate-500 ml-auto text-lg group-hover:text-white transition-colors">logout</span>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;

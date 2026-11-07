import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import DashboardSidebar from '../components/DashboardSidebar';

const stats = [
  { label: 'Today appointments', value: '12', change: '+3 from yesterday', icon: 'event', color: 'bg-primary' },
  { label: 'Weekly revenue', value: '₦124,500', change: '+18% vs last week', icon: 'payments', color: 'bg-emerald-600' },
  { label: 'New clients', value: '45', change: '8 repeat bookings', icon: 'person_add', color: 'bg-blue-600' },
  { label: 'Average rating', value: '4.9', change: '148 total reviews', icon: 'star', color: 'bg-amber-500' },
];

const todayAppointments = [
  { id: 1, customer: "Emmanuel Nduka", service: "Skin Fade + Beard Grooming", time: "10:30 AM", status: "Confirmed", barber: "Tunde", price: "₦6,500" },
  { id: 2, customer: "Chukwudi Eze", service: "Classic Haircut", time: "11:45 AM", status: "Pending", barber: "Femi", price: "₦5,000" },
  { id: 3, customer: "Babatunde Lawal", service: "Executive Grooming Package", time: "01:15 PM", status: "Confirmed", barber: "Tunde", price: "₦12,000" },
  { id: 4, customer: "Osas Ighodaro", service: "Beard Sculpt & Hot Towel", time: "02:30 PM", status: "Completed", barber: "Ibrahim", price: "₦3,500" },
];

const statusStyles = {
  Confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Completed: "bg-blue-50 text-blue-700 border-blue-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

const BarberDashboard = () => {
  const location = useLocation();

  const getSectionTitle = () => {
    if (location.pathname.includes('appointments')) return "Appointments Schedule";
    if (location.pathname.includes('customers')) return "Customer Directory";
    if (location.pathname.includes('payments')) return "Payments & Revenue";
    if (location.pathname.includes('settings')) return "Shop Settings";
    return "Barber Dashboard";
  };

  useEffect(() => {
    const getTitle = (path) => {
      if (path.includes('appointments')) return "Appointments Schedule";
      if (path.includes('customers')) return "Customer Directory";
      if (path.includes('payments')) return "Payments & Revenue";
      if (path.includes('settings')) return "Shop Settings";
      return "Barber Dashboard";
    };
    document.title = `${getTitle(location.pathname)} | Kuttly Business`;
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <DashboardSidebar />
      
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        {/* Dashboard Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-primary text-xs font-semibold uppercase tracking-wider">
                Shop Live • Lekki Phase 1
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight font-heading">
              {getSectionTitle()}
            </h1>
          </div>
          <div className="flex gap-3">
            <Link to="/dashboard/services">
              <button className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-xl border border-[#E5EAF2] text-navy font-semibold text-sm shadow-subtle hover:bg-slate-50 transition-all">
                <span className="material-symbols-outlined text-lg">content_cut</span>
                Manage services
              </button>
            </Link>
            <button className="flex items-center gap-2 bg-primary hover:bg-[#1048bc] text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all">
              <span className="material-symbols-outlined text-lg">add</span>
              New appointment
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white p-5 rounded-2xl border border-[#E5EAF2] shadow-subtle hover:shadow-card transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                  {stat.label}
                </span>
                <div className={`size-10 ${stat.color} text-white rounded-xl flex items-center justify-center shadow-sm`}>
                  <span className="material-symbols-outlined text-xl">{stat.icon}</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-navy tracking-tight font-heading mb-1">
                {stat.value}
              </h3>
              <p className="text-xs text-slate-400 font-medium">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Main Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Appointments Table */}
          <section className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[#E5EAF2] shadow-subtle">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-navy tracking-tight font-heading">
                  Today's appointments
                </h2>
                <p className="text-xs text-slate-500">Live queue and bookings for today</p>
              </div>
              <span className="text-xs font-semibold text-primary hover:underline cursor-pointer">
                View full schedule
              </span>
            </div>
             
            <div className="space-y-3">
              {todayAppointments.map((appt) => (
                <div
                  key={appt.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-[#E5EAF2] hover:border-primary/30 transition-all bg-[#F7F9FC]/60 gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="size-11 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 shrink-0">
                      <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(appt.customer)}&background=EFF5FF&color=155EEF&bold=true`}
                        className="w-full h-full object-cover"
                        alt={appt.customer}
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy text-sm font-heading">{appt.customer}</h4>
                      <p className="text-slate-500 text-xs">{appt.service} • Barber: {appt.barber}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200">
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${statusStyles[appt.status]}`}>
                      {appt.status}
                    </span>
                    <div className="text-right">
                      <span className="text-xs font-bold text-navy block">{appt.time}</span>
                      <span className="text-[11px] font-semibold text-primary">{appt.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Analytics Card */}
          <section className="bg-navy rounded-2xl p-6 text-white relative overflow-hidden shadow-card flex flex-col justify-between">
            <div className="relative z-10">
              <span className="text-primary-light text-xs font-semibold uppercase tracking-wider block mb-2">
                Operations overview
              </span>
              <h2 className="text-xl font-bold mb-6 tracking-tight font-heading">
                Shop performance
              </h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-1.5 text-xs">
                    <span className="text-slate-300 font-medium">Monthly booking completion</span>
                    <span className="text-sm font-bold text-white">92%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[92%] bg-primary rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5 text-xs">
                    <span className="text-slate-300 font-medium">Direct marketplace inquiries</span>
                    <span className="text-sm font-bold text-white">418 visits</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[70%] bg-blue-400 rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5 text-xs">
                    <span className="text-slate-300 font-medium">Customer retention rate</span>
                    <span className="text-sm font-bold text-white">84%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[84%] bg-emerald-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 mt-6 border-t border-white/10">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 mb-4">
                <p className="text-xs text-slate-300 leading-relaxed">
                  💡 Tip: Add high-resolution photos of recent fade styles to boost profile bookings by up to 25%.
                </p>
              </div>
              <Link to="/business/features">
                <button className="w-full bg-white text-navy py-2.5 rounded-xl font-semibold text-xs tracking-wide hover:bg-slate-100 transition-all text-center">
                  Explore business tools
                </button>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default BarberDashboard;
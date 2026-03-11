import React from 'react';
import { Link } from 'react-router-dom';
import DashboardSidebar from '../components/DashboardSidebar';

const stats = [
  { label: 'Today Appointments', value: '12', icon: 'event', color: 'bg-primary' },
  { label: 'Weekly Revenue', value: '₦124,500', icon: 'payments', color: 'bg-emerald-500' },
  { label: 'New Customers', value: '45', icon: 'person_add', color: 'bg-blue-500' },
  { label: 'Avg Rating', value: '4.9', icon: 'star', color: 'bg-amber-500' },
];

const BarberDashboard = () => {
  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <DashboardSidebar />
      
      <main className="flex-1 p-10 overflow-y-auto">
        {/* Dashboard Header */}
        <header className="flex items-center justify-between mb-12">
          <div>
            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block">Welcome Back, Fade Room</span>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Barber Dashboard</h1>
          </div>
          <div className="flex gap-4">
             <Link to="/dashboard/services">
               <button className="flex items-center gap-2 bg-white px-6 py-3.5 rounded-2xl border border-slate-200 text-slate-700 font-bold text-sm shadow-sm hover:bg-slate-50 transition-all active:scale-95 group">
                <span className="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform">content_cut</span>
                Manage Services
               </button>
             </Link>
             <button className="flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-xl shadow-primary/20 hover:bg-blue-700 transition-all active:scale-95 group">
              <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">add</span>
              New Appointment
             </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm transition-all hover:border-primary/20 hover:shadow-xl hover:shadow-slate-200/50 group">
              <div className={`size-14 ${stat.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-${stat.color.split('-')[1]}-500/20 group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined text-3xl">{stat.icon}</span>
              </div>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Main Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Upcoming Appointments Table */}
          <section className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
             <div className="flex items-center justify-between mb-8">
               <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Today's Appointments</h2>
               <button className="text-primary font-bold text-sm hover:underline">View All Schedule</button>
             </div>
             
             <div className="space-y-4">
               {[1, 2, 3, 4].map((i) => (
                 <div key={i} className="flex items-center justify-between p-5 rounded-[1.8rem] border border-slate-50 hover:border-primary/20 transition-all group bg-slate-50/20">
                   <div className="flex items-center gap-5">
                     <div className="size-14 rounded-2xl overflow-hidden shadow-sm bg-white ring-2 ring-slate-100 ring-offset-2">
                       <img src={`https://i.pravatar.cc/100?u=${i}`} className="w-full h-full object-cover" alt="Customer" />
                     </div>
                     <div>
                       <h4 className="font-bold text-slate-900 text-lg mb-1">Emmanuel Nduka</h4>
                       <p className="text-slate-400 text-sm font-medium">Skin Fade + Beard Grooming</p>
                     </div>
                   </div>
                   <div className="text-right flex items-center gap-6">
                     <div className="px-5 py-2.5 bg-white border border-slate-100 rounded-2xl text-center group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                       <p className="text-[10px] font-bold uppercase tracking-widest">Time</p>
                       <p className="text-sm font-bold">10:30 AM</p>
                     </div>
                     <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors cursor-pointer">more_vert</span>
                   </div>
                 </div>
               ))}
             </div>
          </section>

          {/* Quick Stats / Recent Customers */}
          <section className="bg-[#1e3a8a] rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl">
              {/* Mesh Gradient Effect */}
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[200px] h-[200px] bg-white rounded-full blur-[60px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[150px] h-[150px] bg-primary rounded-full blur-[50px]"></div>
              </div>

              <div className="relative z-10">
                <span className="text-primary-light text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Quick Analytics</span>
                <h2 className="text-3xl font-bold mb-10 tracking-tight leading-tight">Customer Engagement</h2>
                
                <div className="space-y-10">
                  <div className="group">
                    <div className="flex justify-between items-end mb-3">
                      <p className="text-sm font-bold tracking-wide uppercase text-white/60">Booking Growth</p>
                      <p className="text-2xl font-bold">+28%</p>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-[70%] bg-primary shadow-lg shadow-primary/40 rounded-full group-hover:w-[75%] transition-all duration-1000"></div>
                    </div>
                  </div>

                  <div className="group">
                    <div className="flex justify-between items-end mb-3">
                      <p className="text-sm font-bold tracking-wide uppercase text-white/60">Profile Visits</p>
                      <p className="text-2xl font-bold">1.2k</p>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-[55%] bg-blue-400 shadow-lg shadow-blue-400/40 rounded-full group-hover:w-[60%] transition-all duration-1000"></div>
                    </div>
                  </div>

                  <div className="group">
                    <div className="flex justify-between items-end mb-3">
                      <p className="text-sm font-bold tracking-wide uppercase text-white/60">Customer Retention</p>
                      <p className="text-2xl font-bold">85%</p>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-emerald-400 shadow-lg shadow-emerald-400/40 rounded-full group-hover:w-[90%] transition-all duration-1000"></div>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-white text-[#1e3a8a] mt-12 py-5 rounded-[1.8rem] font-bold text-sm tracking-widest uppercase hover:bg-slate-100 active:scale-95 transition-all shadow-xl shadow-black/10">
                  Download Full Report
                </button>
              </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default BarberDashboard;

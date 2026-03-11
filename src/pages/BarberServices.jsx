import React, { useState } from 'react';
import DashboardSidebar from '../components/DashboardSidebar';

const initialServices = [
  { id: 1, name: 'Skin Fade', description: 'Modern tapered cut with sharp finish', price: '₦4,500', duration: '45 mins', category: 'Haircut' },
  { id: 2, name: 'Beard Grooming', description: 'Trim, shape and hot towel finish', price: '3,000', duration: '30 mins', category: 'Beard' },
  { id: 3, name: 'Traditional Shave', description: 'Classic straight razor shave', price: '₦5,000', duration: '40 mins', category: 'Shave' },
];

const BarberServices = () => {
  const [services, setServices] = useState(initialServices);

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <DashboardSidebar />
      
      <main className="flex-1 p-10 overflow-y-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Manage Services</h1>
            <p className="text-slate-500 font-medium">Create and manage your price list and service offerings.</p>
          </div>
          <button className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95">
            <span className="material-symbols-outlined font-bold">add</span>
            New Service
          </button>
        </header>

        {/* Categories Bar */}
        <div className="flex gap-4 mb-10 overflow-x-auto no-scrollbar">
           {['All', 'Haircut', 'Beard', 'Facial', 'Coloring'].map((cat, i) => (
             <button 
               key={cat}
               className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all border-2 ${
                 i === 0 ? 'bg-primary text-white border-primary shadow-lg shadow-primary/10' : 'bg-white text-slate-500 border-white hover:border-slate-200'
               }`}
             >
               {cat}
             </button>
           ))}
        </div>

        {/* Services List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all hover:-translate-y-1">
              <div className="flex justify-between items-start mb-6">
                <div className="size-16 rounded-[1.5rem] bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <span className="material-symbols-outlined text-4xl">content_cut</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-xl">edit</span>
                  </button>
                  <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-red-500 transition-colors">
                    <span className="material-symbols-outlined text-xl">delete</span>
                  </button>
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">{service.category}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    {service.duration}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors mb-2 tracking-tight">{service.name}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{service.description}</p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Fixed Cost</span>
                  <span className="text-2xl font-bold text-slate-900 tracking-tight">{service.price}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest group-hover:block">Toggle Status</span>
                  <div className="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer ring-4 ring-emerald-500/10">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Add New Placeholder */}
          <button className="border-4 border-dashed border-slate-100 rounded-[2.5rem] p-8 flex flex-col items-center justify-center gap-4 hover:border-primary/20 hover:bg-white transition-all group">
            <div className="size-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-primary/5 group-hover:text-primary transition-all">
              <span className="material-symbols-outlined text-4xl">add</span>
            </div>
            <span className="font-bold text-slate-400 group-hover:text-slate-900">Add New Service</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default BarberServices;

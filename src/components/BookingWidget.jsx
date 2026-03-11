import React from 'react';

const BookingWidget = () => {
  return (
    <div className="sticky top-24 flex flex-col gap-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-primary p-4 text-white">
          <h4 className="font-bold text-lg">Instant Booking</h4>
          <p className="text-xs text-white/80">Pick a time that works for you</p>
        </div>
        <div className="p-6">
          {/* Calendar Mockup */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h5 className="font-bold text-sm text-slate-900">October 2023</h5>
              <div className="flex gap-2">
                <button className="size-8 rounded-lg flex items-center justify-center bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                </button>
                <button className="size-8 rounded-lg flex items-center justify-center bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center text-[10px] text-slate-400 font-bold uppercase mb-2">
              <div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div><div>Su</div>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {[24, 25].map(d => (
                <div key={d} className="aspect-square flex items-center justify-center text-xs text-slate-300">{d}</div>
              ))}
              {[26, 27].map(d => (
                <div key={d} className="aspect-square flex items-center justify-center text-xs text-slate-900 hover:bg-primary/10 rounded-lg cursor-pointer transition-colors">{d}</div>
              ))}
              <div className="aspect-square flex items-center justify-center text-xs bg-primary text-white rounded-lg font-bold shadow-md shadow-primary/20">28</div>
              {[29, 30].map(d => (
                <div key={d} className="aspect-square flex items-center justify-center text-xs text-slate-900 hover:bg-primary/10 rounded-lg cursor-pointer transition-colors">{d}</div>
              ))}
            </div>
          </div>
          {/* Time Picker */}
          <div className="mb-6">
            <h5 className="font-bold text-sm text-slate-900 mb-3">Available Times</h5>
            <div className="grid grid-cols-3 gap-2">
              {['09:00 AM', '10:30 AM'].map(t => (
                <button key={t} className="py-2 text-xs border border-slate-200 rounded-lg text-slate-600 hover:border-primary hover:text-primary transition-colors">{t}</button>
              ))}
              <button className="py-2 text-xs bg-primary/10 border border-primary text-primary rounded-lg font-bold">12:00 PM</button>
              {['02:30 PM', '04:00 PM', '05:30 PM'].map(t => (
                <button key={t} className="py-2 text-xs border border-slate-200 rounded-lg text-slate-600 hover:border-primary hover:text-primary transition-colors">{t}</button>
              ))}
            </div>
          </div>
          <button className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
            Confirm Appointment
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
          <p className="text-center text-[11px] text-slate-400 mt-4 font-medium">
            Free cancellation up to 24h before appointment
          </p>
        </div>
      </div>
      {/* Location Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 overflow-hidden shadow-sm">
        <h5 className="font-bold text-sm text-slate-900 mb-3">Location</h5>
        <div className="h-32 rounded-lg bg-slate-100 flex items-center justify-center relative mb-3 overflow-hidden group cursor-pointer border border-slate-100">
           <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=600" 
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
            alt="Map"
          />
          <div className="relative z-10 flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-4xl fill-1 shadow-sm" style={{ fontVariationSettings: '"FILL" 1' }}>location_on</span>
          </div>
        </div>
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]">map</span>
          Lekki Phase 1, Lagos
        </p>
      </div>
    </div>
  );
};

export default BookingWidget;

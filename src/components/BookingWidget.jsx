import React, { useState } from 'react';

const availableTimes = [
  '09:00 AM',
  '10:15 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:15 PM'
];

const availableDates = [
  { day: 'Wed', date: 24, month: 'Oct' },
  { day: 'Thu', date: 25, month: 'Oct' },
  { day: 'Fri', date: 26, month: 'Oct' },
  { day: 'Sat', date: 27, month: 'Oct' },
  { day: 'Sun', date: 28, month: 'Oct' },
];

const BookingWidget = ({ selectedService }) => {
  const [selectedDateIndex, setSelectedDateIndex] = useState(2); // default Friday 26
  const [selectedTime, setSelectedTime] = useState('11:30 AM');
  const [isBooked, setIsBooked] = useState(false);

  const activeService = selectedService || {
    title: 'Classic Haircut',
    price: '₦5,000',
    duration: '45 mins'
  };

  const handleConfirm = () => {
    setIsBooked(true);
  };

  return (
    <div className="sticky top-24 flex flex-col gap-6">
      <div className="bg-white border border-[#E5EAF2] rounded-2xl shadow-card overflow-hidden">
        {/* Header */}
        <div className="bg-navy p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-base font-heading">Book Appointment</h4>
              <p className="text-xs text-slate-300 mt-0.5">Select a date and available slot</p>
            </div>
            <span className="material-symbols-outlined text-primary text-2xl">event</span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {isBooked ? (
            <div className="text-center py-4">
              <div className="size-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <span className="material-symbols-outlined text-3xl font-bold">check_circle</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-3">
                <span className="size-2 rounded-full bg-emerald-600"></span>
                Confirmed
              </div>

              <h5 className="text-lg font-bold text-navy font-heading mb-1">
                Booking confirmed!
              </h5>
              <p className="text-xs text-slate-600 mb-5">
                We've reserved your slot at The Fade Room Lagos. A confirmation SMS will be sent shortly.
              </p>

              <div className="bg-[#F7F9FC] border border-[#E5EAF2] rounded-xl p-4 text-left text-xs space-y-2 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-500">Service:</span>
                  <span className="font-bold text-navy">{activeService.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Date & Time:</span>
                  <span className="font-bold text-navy">{availableDates[selectedDateIndex].day}, {availableDates[selectedDateIndex].date} {availableDates[selectedDateIndex].month} at {selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Estimated Total:</span>
                  <span className="font-bold text-primary text-sm">{activeService.price}</span>
                </div>
              </div>

              <button
                onClick={() => setIsBooked(false)}
                className="w-full bg-[#EFF5FF] hover:bg-primary/15 text-primary font-semibold py-2.5 rounded-xl text-xs transition-colors"
              >
                Book another service
              </button>
            </div>
          ) : (
            <>
              {/* Selected Service Summary */}
              <div className="mb-5 p-3.5 bg-[#F7F9FC] border border-[#E5EAF2] rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 font-medium block">Selected service</span>
                  <h5 className="font-bold text-sm text-navy font-heading">{activeService.title}</h5>
                  <span className="text-xs text-slate-500">{activeService.duration}</span>
                </div>
                <span className="text-base font-bold text-primary">{activeService.price}</span>
              </div>

              {/* Date Picker */}
              <div className="mb-5">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-navy uppercase tracking-wider">Choose Date</span>
                  <span className="text-xs text-slate-500 font-medium">October 2025</span>
                </div>
                <div className="grid grid-cols-5 gap-2 text-center">
                  {availableDates.map((item, idx) => {
                    const isSelected = selectedDateIndex === idx;
                    return (
                      <button
                        key={item.date}
                        type="button"
                        onClick={() => setSelectedDateIndex(idx)}
                        className={`p-2 rounded-xl flex flex-col items-center justify-center transition-all border ${isSelected
                            ? 'bg-primary text-white border-primary shadow-sm font-semibold'
                            : 'bg-white border-[#E5EAF2] text-slate-700 hover:border-slate-300'
                          }`}
                      >
                        <span className={`text-[10px] uppercase ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                          {item.day}
                        </span>
                        <span className="text-sm font-bold mt-0.5">{item.date}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Picker */}
              <div className="mb-6">
                <span className="text-xs font-bold text-navy uppercase tracking-wider block mb-3">
                  Available Slots
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {availableTimes.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 px-2 text-xs rounded-xl font-medium transition-all text-center border ${isSelected
                            ? 'bg-primary text-white border-primary shadow-sm font-bold'
                            : 'bg-white border-[#E5EAF2] text-slate-700 hover:border-primary/40 hover:text-primary'
                          }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Confirm CTA */}
              <button
                type="button"
                onClick={handleConfirm}
                className="w-full bg-primary hover:bg-[#1048bc] text-white py-3.5 rounded-xl font-semibold text-sm transition-all shadow-sm hover:shadow flex items-center justify-center gap-1.5"
              >
                <span>Confirm appointment</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 mt-4 font-medium text-center">
                <span className="material-symbols-outlined text-sm text-slate-400">lock</span>
                <span>Free cancellation up to 2 hours before cut</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Location Details Card */}
      <div className="bg-white border border-[#E5EAF2] rounded-2xl p-4 shadow-subtle">
        <h5 className="font-bold text-xs text-navy uppercase tracking-wider mb-2 font-heading">
          Shop Location
        </h5>
        <p className="text-xs text-slate-600 mb-3 flex items-start gap-1.5">
          <span className="material-symbols-outlined text-sm text-primary mt-0.5">location_on</span>
          Plot 14 Admiralty Way, Lekki Phase 1, Lagos State
        </p>
        <div className="h-28 rounded-xl bg-slate-100 flex items-center justify-center relative overflow-hidden border border-[#E5EAF2]">
          <img
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=600"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
            alt="Lekki Map"
          />
          <div className="relative z-10 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white text-xs font-semibold text-navy flex items-center gap-1 shadow-sm">
            <span className="material-symbols-outlined text-primary text-sm">near_me</span>
            Lekki Phase 1
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingWidget;
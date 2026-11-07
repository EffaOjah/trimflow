import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardSidebar from '../components/DashboardSidebar';

const stats = [
  { label: 'Today appointments', value: '12', change: '+3 from yesterday', icon: 'event', color: 'bg-primary' },
  { label: 'Weekly revenue', value: '₦124,500', change: '+18% vs last week', icon: 'payments', color: 'bg-emerald-600' },
  { label: 'New clients', value: '45', change: '8 repeat bookings', icon: 'person_add', color: 'bg-blue-600' },
  { label: 'Average rating', value: '4.9', change: '148 total reviews', icon: 'star', color: 'bg-amber-500' },
];

const initialAppointments = [
  { id: 1, customer: "Emmanuel Nduka", phone: "+234 803 123 4567", service: "Skin Fade + Beard Grooming", time: "10:30 AM", status: "Confirmed", barber: "Tunde", price: "₦6,500", date: "Today" },
  { id: 2, customer: "Chukwudi Eze", phone: "+234 812 987 6543", service: "Classic Haircut", time: "11:45 AM", status: "Pending", barber: "Femi", price: "₦5,000", date: "Today" },
  { id: 3, customer: "Babatunde Lawal", phone: "+234 701 555 4321", service: "Executive Grooming Package", time: "01:15 PM", status: "Confirmed", barber: "Tunde", price: "₦12,000", date: "Today" },
  { id: 4, customer: "Osas Ighodaro", phone: "+234 805 777 8899", service: "Beard Sculpt & Hot Towel", time: "02:30 PM", status: "Completed", barber: "Ibrahim", price: "₦3,500", date: "Today" },
  { id: 5, customer: "David Adeleke", phone: "+234 802 333 4444", service: "Taper Fade & Lineup", time: "04:00 PM", status: "Confirmed", barber: "Femi", price: "₦5,000", date: "Today" },
  { id: 6, customer: "Kolawole Sanusi", phone: "+234 816 222 1111", service: "Traditional Hot Towel Shave", time: "05:15 PM", status: "Cancelled", barber: "Ibrahim", price: "₦5,000", date: "Today" }
];

const initialCustomers = [
  { id: 1, name: "Emmanuel Nduka", phone: "+234 803 123 4567", visits: 14, favorite: "Skin Fade + Beard", lastVisit: "Today", tag: "VIP" },
  { id: 2, name: "Chukwudi Eze", phone: "+234 812 987 6543", visits: 3, favorite: "Classic Haircut", lastVisit: "Oct 12, 2025", tag: "Regular" },
  { id: 3, name: "Babatunde Lawal", phone: "+234 701 555 4321", visits: 8, favorite: "Executive Package", lastVisit: "Oct 04, 2025", tag: "Regular" },
  { id: 4, name: "Osas Ighodaro", phone: "+234 805 777 8899", visits: 1, favorite: "Beard Sculpt", lastVisit: "Oct 20, 2025", tag: "New" },
  { id: 5, name: "David Adeleke", phone: "+234 802 333 4444", visits: 22, favorite: "Taper Fade", lastVisit: "Sep 28, 2025", tag: "VIP" },
];

const transactions = [
  { id: 'TXN-9041', customer: "Emmanuel Nduka", service: "Skin Fade + Beard", method: "Paystack (Card)", amount: "₦6,500", date: "Today, 10:32 AM", status: "Settled" },
  { id: 'TXN-9040', customer: "Babatunde Lawal", service: "Executive Package", method: "Bank Transfer", amount: "₦12,000", date: "Today, 09:15 AM", status: "Settled" },
  { id: 'TXN-9039', customer: "Osas Ighodaro", service: "Beard Sculpt", method: "Shop POS", amount: "₦3,500", date: "Yesterday", status: "Settled" },
  { id: 'TXN-9038', customer: "David Adeleke", service: "Taper Fade", method: "Paystack (Card)", amount: "₦5,000", date: "Yesterday", status: "Settled" },
];

const statusStyles = {
  Confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Completed: "bg-blue-50 text-blue-700 border-blue-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
  Settled: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const BarberDashboard = () => {
  const location = useLocation();
  const [appointments, setAppointments] = useState(initialAppointments);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [customerSearch, setCustomerSearch] = useState('');
  const [shopSettings, setShopSettings] = useState({
    shopName: "The Fade Room Lagos",
    address: "Plot 14 Admiralty Way, Lekki Phase 1",
    city: "Lagos State",
    whatsapp: "+234 800 5888 59",
    openingHours: "Mon - Sat: 9:00 AM - 8:00 PM",
    smsReminders: true,
    requireDeposit: false
  });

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

  const handleStatusChange = (id, newStatus) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
  };

  const filteredAppointments = selectedFilter === 'All'
    ? appointments
    : appointments.filter(a => a.status === selectedFilter);

  const filteredCustomers = initialCustomers.filter(c => 
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.phone.includes(customerSearch)
  );

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#F7F9FC] font-sans text-navy">
      <DashboardSidebar />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-10 overflow-y-auto">
        {/* Dashboard Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-primary text-xs font-semibold uppercase tracking-wider">
                {shopSettings.shopName} • Lekki Phase 1
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight font-heading">
              {getSectionTitle()}
            </h1>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link to="/dashboard/services">
              <button className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-[#E5EAF2] text-navy font-semibold text-xs shadow-subtle hover:bg-slate-50 transition-all">
                <span className="material-symbols-outlined text-base">content_cut</span>
                Manage services
              </button>
            </Link>
            <Link to="/barber/1" target="_blank" rel="noopener noreferrer">
              <button className="flex items-center gap-1.5 bg-[#EFF5FF] text-primary px-4 py-2.5 rounded-xl border border-primary/20 font-semibold text-xs hover:bg-primary/15 transition-all">
                <span className="material-symbols-outlined text-base">visibility</span>
                View live shop
              </button>
            </Link>
          </div>
        </header>

        {/* ========================================================= */}
        {/* 1. OVERVIEW VIEW (Default /dashboard)                     */}
        {/* ========================================================= */}
        {location.pathname === '/dashboard' && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  whileHover={{ y: -2 }}
                  className="bg-white p-5 rounded-2xl border border-[#E5EAF2] shadow-subtle hover:shadow-card transition-all"
                >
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
                </motion.div>
              ))}
            </div>

            {/* Main Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Today's Appointments Queue */}
              <section className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[#E5EAF2] shadow-subtle">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-bold text-navy tracking-tight font-heading">
                      Today's queue
                    </h2>
                    <p className="text-xs text-slate-500">Scheduled appointments for today</p>
                  </div>
                  <Link to="/dashboard/appointments" className="text-xs font-semibold text-primary hover:underline">
                    View full schedule →
                  </Link>
                </div>
                 
                <div className="space-y-3">
                  {appointments.slice(0, 4).map((appt) => (
                    <motion.div
                      key={appt.id}
                      whileHover={{ scale: 1.005 }}
                      transition={{ duration: 0.15 }}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-[#E5EAF2] hover:border-primary/30 transition-all bg-[#F7F9FC]/60 gap-3"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="size-10 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 shrink-0">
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
                    </motion.div>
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
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '92%' }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full bg-primary rounded-full"
                        ></motion.div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1.5 text-xs">
                        <span className="text-slate-300 font-medium">Direct marketplace inquiries</span>
                        <span className="text-sm font-bold text-white">418 visits</span>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '70%' }}
                          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                          className="h-full bg-blue-400 rounded-full"
                        ></motion.div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1.5 text-xs">
                        <span className="text-slate-300 font-medium">Customer retention rate</span>
                        <span className="text-sm font-bold text-white">84%</span>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '84%' }}
                          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                          className="h-full bg-emerald-400 rounded-full"
                        ></motion.div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-6 mt-6 border-t border-white/10">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 mb-4">
                    <p className="text-xs text-slate-300 leading-relaxed">
                      💡 Pro Tip: Keeping your portfolio fresh with weekly cuts increases direct bookings by up to 25%.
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
          </>
        )}

        {/* ========================================================= */}
        {/* 2. APPOINTMENTS SCHEDULE VIEW (/dashboard/appointments)   */}
        {/* ========================================================= */}
        {location.pathname.includes('appointments') && (
          <section className="bg-white rounded-2xl p-6 border border-[#E5EAF2] shadow-subtle">
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E5EAF2]">
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {['All', 'Confirmed', 'Pending', 'Completed', 'Cancelled'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedFilter === tab
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-[#F7F9FC] text-slate-600 hover:text-navy hover:bg-slate-100'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {filteredAppointments.length} appointments listed
              </span>
            </div>

            {/* Schedule Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5EAF2] text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="pb-3 pl-2">Customer</th>
                    <th className="pb-3">Service</th>
                    <th className="pb-3">Barber</th>
                    <th className="pb-3">Time</th>
                    <th className="pb-3">Price</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right pr-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF2]">
                  {filteredAppointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-[#F7F9FC] transition-colors">
                      <td className="py-4 pl-2 font-semibold text-navy">
                        <div>
                          <span>{appt.customer}</span>
                          <span className="block text-[11px] text-slate-400 font-normal">{appt.phone}</span>
                        </div>
                      </td>
                      <td className="py-4 text-slate-700">{appt.service}</td>
                      <td className="py-4 text-slate-600">{appt.barber}</td>
                      <td className="py-4 font-semibold text-navy">{appt.time}</td>
                      <td className="py-4 font-bold text-navy">{appt.price}</td>
                      <td className="py-4">
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${statusStyles[appt.status]}`}>
                          {appt.status}
                        </span>
                      </td>
                      <td className="py-4 text-right pr-2">
                        {appt.status === 'Pending' && (
                          <button
                            onClick={() => handleStatusChange(appt.id, 'Confirmed')}
                            className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors"
                          >
                            Confirm
                          </button>
                        )}
                        {appt.status === 'Confirmed' && (
                          <button
                            onClick={() => handleStatusChange(appt.id, 'Completed')}
                            className="bg-blue-50 text-blue-700 hover:bg-blue-100 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors"
                          >
                            Mark Done
                          </button>
                        )}
                        {appt.status === 'Completed' && (
                          <span className="text-[11px] text-slate-400">Completed</span>
                        )}
                        {appt.status === 'Cancelled' && (
                          <span className="text-[11px] text-slate-400">Cancelled</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* 3. CUSTOMER DIRECTORY VIEW (/dashboard/customers)        */}
        {/* ========================================================= */}
        {location.pathname.includes('customers') && (
          <section className="bg-white rounded-2xl p-6 border border-[#E5EAF2] shadow-subtle">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="relative max-w-sm w-full">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Search customer by name or phone..."
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E5EAF2] text-xs text-navy focus:outline-none focus:border-primary"
                />
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {filteredCustomers.length} registered clients
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5EAF2] text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="pb-3 pl-2">Client Name</th>
                    <th className="pb-3">Phone</th>
                    <th className="pb-3">Total Cuts</th>
                    <th className="pb-3">Favorite Service</th>
                    <th className="pb-3">Last Visit</th>
                    <th className="pb-3 text-right pr-2">Tier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF2]">
                  {filteredCustomers.map((cust) => (
                    <tr key={cust.id} className="hover:bg-[#F7F9FC] transition-colors">
                      <td className="py-4 pl-2 font-semibold text-navy flex items-center gap-2.5">
                        <div className="size-8 rounded-full bg-[#EFF5FF] text-primary flex items-center justify-center font-bold">
                          {cust.name[0]}
                        </div>
                        <span>{cust.name}</span>
                      </td>
                      <td className="py-4 text-slate-600">{cust.phone}</td>
                      <td className="py-4 font-bold text-navy">{cust.visits} visits</td>
                      <td className="py-4 text-slate-700">{cust.favorite}</td>
                      <td className="py-4 text-slate-500">{cust.lastVisit}</td>
                      <td className="py-4 text-right pr-2">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          cust.tag === 'VIP' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                          cust.tag === 'Regular' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {cust.tag}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* 4. PAYMENTS & REVENUE VIEW (/dashboard/payments)         */}
        {/* ========================================================= */}
        {location.pathname.includes('payments') && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-[#E5EAF2] shadow-subtle">
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">
                  Available Payout
                </span>
                <h3 className="text-2xl font-bold text-navy font-heading">₦98,500</h3>
                <p className="text-[11px] text-emerald-600 font-medium mt-1">Ready for withdrawal to bank</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E5EAF2] shadow-subtle">
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">
                  Pending Settlement
                </span>
                <h3 className="text-2xl font-bold text-navy font-heading">₦26,000</h3>
                <p className="text-[11px] text-slate-400 font-medium mt-1">Settles tomorrow at 06:00 AM</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E5EAF2] shadow-subtle">
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">
                  This Month Total
                </span>
                <h3 className="text-2xl font-bold text-primary font-heading">₦842,500</h3>
                <p className="text-[11px] text-slate-400 font-medium mt-1">100% earnings kept (No commission)</p>
              </div>
            </div>

            <section className="bg-white rounded-2xl p-6 border border-[#E5EAF2] shadow-subtle">
              <h2 className="text-lg font-bold text-navy tracking-tight font-heading mb-4">
                Recent Transactions
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E5EAF2] text-slate-400 font-semibold uppercase tracking-wider">
                      <th className="pb-3 pl-2">Ref ID</th>
                      <th className="pb-3">Customer</th>
                      <th className="pb-3">Service</th>
                      <th className="pb-3">Payment Method</th>
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Amount</th>
                      <th className="pb-3 text-right pr-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EAF2]">
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-[#F7F9FC] transition-colors">
                        <td className="py-4 pl-2 font-mono text-slate-500">{tx.id}</td>
                        <td className="py-4 font-semibold text-navy">{tx.customer}</td>
                        <td className="py-4 text-slate-600">{tx.service}</td>
                        <td className="py-4 text-slate-600">{tx.method}</td>
                        <td className="py-4 text-slate-400">{tx.date}</td>
                        <td className="py-4 font-bold text-navy">{tx.amount}</td>
                        <td className="py-4 text-right pr-2">
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-200">
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* ========================================================= */}
        {/* 5. SHOP SETTINGS VIEW (/dashboard/settings)              */}
        {/* ========================================================= */}
        {location.pathname.includes('settings') && (
          <section className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5EAF2] shadow-subtle max-w-3xl">
            <h2 className="text-xl font-bold text-navy tracking-tight font-heading mb-6">
              Shop Profile & Operational Preferences
            </h2>

            <form onSubmit={(e) => { e.preventDefault(); alert('Settings saved successfully!'); }} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Barbershop name</label>
                  <input
                    type="text"
                    value={shopSettings.shopName}
                    onChange={(e) => setShopSettings({ ...shopSettings, shopName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EAF2] text-xs text-navy focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">WhatsApp support phone</label>
                  <input
                    type="text"
                    value={shopSettings.whatsapp}
                    onChange={(e) => setShopSettings({ ...shopSettings, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EAF2] text-xs text-navy focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Street address</label>
                <input
                  type="text"
                  value={shopSettings.address}
                  onChange={(e) => setShopSettings({ ...shopSettings, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EAF2] text-xs text-navy focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">City & State</label>
                  <input
                    type="text"
                    value={shopSettings.city}
                    onChange={(e) => setShopSettings({ ...shopSettings, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EAF2] text-xs text-navy focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Working hours</label>
                  <input
                    type="text"
                    value={shopSettings.openingHours}
                    onChange={(e) => setShopSettings({ ...shopSettings, openingHours: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EAF2] text-xs text-navy focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5EAF2] space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-semibold text-navy">Automated SMS appointment reminders</h4>
                    <p className="text-[11px] text-slate-500">Send reminder SMS 2 hours before scheduled haircut</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={shopSettings.smsReminders}
                    onChange={(e) => setShopSettings({ ...shopSettings, smsReminders: e.target.checked })}
                    className="size-4 text-primary rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-semibold text-navy">Require advance deposit</h4>
                    <p className="text-[11px] text-slate-500">Clients pay ₦1,000 non-refundable booking deposit</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={shopSettings.requireDeposit}
                    onChange={(e) => setShopSettings({ ...shopSettings, requireDeposit: e.target.checked })}
                    className="size-4 text-primary rounded"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="bg-primary hover:bg-[#1048bc] text-white px-6 py-2.5 rounded-xl font-semibold text-xs shadow-sm transition-all"
                >
                  Save settings
                </button>
              </div>
            </form>
          </section>
        )}
      </main>
    </div>
  );
};

export default BarberDashboard;
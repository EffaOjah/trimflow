import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardSidebar from '../components/DashboardSidebar';

const initialServices = [
  { id: 1, name: 'Skin Fade', description: 'Modern tapered cut with crisp razor-sharp finish', price: '₦4,500', duration: '45 mins', category: 'Haircut', active: true },
  { id: 2, name: 'Beard Grooming', description: 'Trim, shape, hot towel compress and beard balm', price: '₦3,000', duration: '30 mins', category: 'Beard', active: true },
  { id: 3, name: 'Traditional Hot Towel Shave', description: 'Classic straight razor shave with cooling aftershave', price: '₦5,000', duration: '40 mins', category: 'Shave', active: true },
  { id: 4, name: 'Executive Grooming Package', description: 'Haircut, beard trim, facial scrub, and scalp massage', price: '₦12,000', duration: '90 mins', category: 'Combo', active: true },
];

const BarberServices = () => {
  const [services, setServices] = useState(initialServices);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState('');
  const [newServiceDuration, setNewServiceDuration] = useState('30 mins');
  const [newServiceCategory, setNewServiceCategory] = useState('Haircut');

  useEffect(() => {
    document.title = "Manage Services | Kuttly Business";
  }, []);

  const handleToggle = (id) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newServiceName.trim() || !newServicePrice.trim()) return;

    const newService = {
      id: Date.now(),
      name: newServiceName.trim(),
      description: 'Custom client grooming service',
      price: newServicePrice.startsWith('₦') ? newServicePrice : `₦${newServicePrice}`,
      duration: newServiceDuration,
      category: newServiceCategory,
      active: true,
    };

    setServices((prev) => [...prev, newService]);
    setNewServiceName('');
    setNewServicePrice('');
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#F7F9FC] font-sans text-navy">
      <DashboardSidebar />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-10 overflow-y-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link to="/dashboard" className="text-xs text-slate-400 hover:text-primary transition-colors">
                Dashboard
              </Link>
              <span className="text-slate-300 text-xs">/</span>
              <span className="text-xs font-semibold text-primary">Services</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight font-heading">
              Manage Services
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              Set transparent prices, durations, and availability for clients booking online.
            </p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-2 bg-primary hover:bg-[#1048bc] text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            Add new service
          </button>
        </header>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
              className={`bg-white rounded-2xl p-6 border transition-all shadow-subtle hover:shadow-card flex flex-col justify-between ${
                service.active ? 'border-[#E5EAF2]' : 'border-slate-200 opacity-60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold text-primary px-2.5 py-0.5 bg-[#EFF5FF] rounded-md">
                    {service.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    {service.duration}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-navy mb-1.5 font-heading">
                  {service.name}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5EAF2] flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 font-medium block">Price</span>
                  <span className="text-xl font-bold text-navy tracking-tight">{service.price}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium">
                    {service.active ? 'Active' : 'Disabled'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggle(service.id)}
                    className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                      service.active ? 'bg-primary' : 'bg-slate-300'
                    }`}
                    aria-label={`Toggle ${service.name}`}
                  >
                    <span
                      className={`block size-4 rounded-full bg-white transition-transform ${
                        service.active ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Add Placeholder Card */}
          <motion.button
            onClick={() => setShowAddModal(true)}
            whileHover={{ scale: 1.02, y: -2 }}
            transition={{ duration: 0.2 }}
            className="border-2 border-dashed border-[#E5EAF2] hover:border-primary/40 bg-white/40 hover:bg-white rounded-2xl p-8 flex flex-col items-center justify-center gap-3 transition-all group min-h-[200px]"
          >
            <div className="size-12 rounded-xl bg-[#EFF5FF] text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-2xl">add</span>
            </div>
            <div className="text-center">
              <span className="font-bold text-sm text-navy block font-heading">Add a service</span>
              <span className="text-xs text-slate-500">Define custom pricing and duration</span>
            </div>
          </motion.button>
        </div>

        {/* Add Service Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E5EAF2]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-navy font-heading">Add new service</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-navy p-1"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>

              <form onSubmit={handleAddService} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Service name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Buzz Cut with Beard Line"
                    value={newServiceName}
                    onChange={(e) => setNewServiceName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EAF2] text-sm text-navy focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Price (₦)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 4,000"
                      value={newServicePrice}
                      onChange={(e) => setNewServicePrice(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EAF2] text-sm text-navy focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Duration</label>
                    <select
                      value={newServiceDuration}
                      onChange={(e) => setNewServiceDuration(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EAF2] text-sm text-navy focus:outline-none focus:border-primary bg-white"
                    >
                      <option value="20 mins">20 mins</option>
                      <option value="30 mins">30 mins</option>
                      <option value="45 mins">45 mins</option>
                      <option value="60 mins">60 mins</option>
                      <option value="90 mins">90 mins</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Category</label>
                  <select
                    value={newServiceCategory}
                    onChange={(e) => setNewServiceCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EAF2] text-sm text-navy focus:outline-none focus:border-primary bg-white"
                  >
                    <option value="Haircut">Haircut</option>
                    <option value="Beard">Beard</option>
                    <option value="Shave">Shave</option>
                    <option value="Braids">Braids</option>
                    <option value="Combo">Combo Package</option>
                  </select>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-[#E5EAF2] text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-primary hover:bg-[#1048bc] text-white text-sm font-semibold shadow-sm transition-colors"
                  >
                    Save service
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default BarberServices;
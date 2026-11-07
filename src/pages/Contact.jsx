import React, { useState } from 'react';

const Contact = () => {
  React.useEffect(() => {
    document.title = "Contact Us | Kuttly";
  }, []);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, sending, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-[#fafbff] min-h-screen">
      {/* Hero Section */}
      <section className="relative px-6 py-24 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[40%] h-full bg-primary/20 blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-[30%] h-full bg-blue-600/10 blur-[100px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-primary/20 text-primary rounded-full">
            Get In Touch
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-8">
            Let's start a <span className="text-primary">conversation</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Whether you're a barber looking to grow your business or a client with feedback, 
            we're here to help you revolutionize the grooming experience.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Contact Information</h2>
              <div className="space-y-6">
                {[
                  { 
                    icon: "location_on", 
                    title: "Our Office", 
                    content: "Corporate Suites, Calabar, Cross River State, Nigeria",
                    sub: "Main HQ"
                  },
                  { 
                    icon: "mail", 
                    title: "Email Us", 
                    content: "hello@kuttly.com",
                    sub: "Support - 24/7"
                  },
                  { 
                    icon: "call", 
                    title: "Call/WhatsApp", 
                    content: "+234 800 KUTTLY",
                    sub: "Mon-Fri, 9am - 5pm"
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="size-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                      <span className="material-symbols-outlined font-bold">{item.icon}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{item.sub}</p>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-slate-600 font-medium">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="p-8 bg-primary rounded-[2rem] text-white">
              <h3 className="text-xl font-bold mb-4">Follow our journey</h3>
              <p className="opacity-80 mb-6 text-sm">Join our growing community of professionals and style enthusiasts.</p>
              <div className="flex gap-4">
                {[
                  { name: 'facebook', icon: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/> },
                  { name: 'instagram', icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/> },
                  { name: 'X', icon: <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153zm-1.291 19.497h2.039L6.486 3.24H4.298l13.312 17.41z"/> },
                  { name: 'linkedin', icon: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/> },
                ].map((social) => (
                  <a 
                    key={social.name} 
                    href="#" 
                    aria-label={social.name}
                    className="size-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-all p-2.5"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                      {social.icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h2 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Send us a message</h2>
              
              {status === 'success' ? (
                <div className="bg-green-50 border border-green-100 p-8 rounded-3xl text-center">
                  <div className="size-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-3xl font-bold">check</span>
                  </div>
                  <h3 className="text-xl font-bold text-green-900 mb-2">Message Sent!</h3>
                  <p className="text-green-700 font-medium">Thank you for reaching out. Our team will get back to you shortly.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-sm font-bold text-green-600 hover:text-green-800"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe" 
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com" 
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                    <input 
                      required
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?" 
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                    <textarea 
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6" 
                      placeholder="Tell us what's on your mind..." 
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 focus:ring-4 focus:ring-primary/10 transition-all font-medium resize-none"
                    ></textarea>
                  </div>
                  <button 
                    disabled={status === 'sending'}
                    className={`w-full bg-primary text-white font-bold py-5 rounded-2xl shadow-2xl shadow-primary/30 active:scale-[0.98] transition-all text-lg flex items-center justify-center gap-3 ${status === 'sending' ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700'}`}
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="material-symbols-outlined animate-spin">refresh</span>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <span className="material-symbols-outlined">send</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Segment (Visual) */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto aspect-[21/9] bg-slate-200 rounded-[3rem] overflow-hidden relative shadow-inner">
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/5">
            <div className="text-center group cursor-pointer">
              <div className="size-20 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl">location_on</span>
              </div>
              <p className="font-bold text-slate-600">Calabar, Nigeria</p>
            </div>
          </div>
          {/* In a real app, integrate Google Maps or Mapbox here */}
        </div>
      </section>
    </div>
  );
};

export default Contact;

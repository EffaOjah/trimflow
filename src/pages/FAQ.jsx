import React, { useState } from 'react';

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "What is TrimFlow?",
        a: "TrimFlow is Nigeria's leading marketplace for barbers and grooming services. We connect clients with top-rated barbershops, making it easy to discover styles, compare prices, and book appointments online."
      },
      {
        q: "Is TrimFlow available in my city?",
        a: "We are currently active in Lagos, Abuja, and Port Harcourt, with plans to expand to more Nigerian cities soon. Check our explore page to see barbers near you."
      }
    ]
  },
  {
    category: "For Clients",
    questions: [
      {
        q: "How do I book an appointment?",
        a: "Simply browse our marketplace or explore page, find a barber you like, click on their profile, select the services you want, and choose an available time slot. You'll receive a confirmation instantly."
      },
      {
        q: "Can I cancel or reschedule my booking?",
        a: "Yes, you can manage your bookings through your client dashboard. Please check the specific barber's cancellation policy, as some may require notice for a full refund or to avoid a cancellation fee."
      },
      {
        q: "How do I pay for my haircut?",
        a: "We support both online payments via Paystack and Flutterwave, as well as 'Pay at Shop' options depending on the barber's preference."
      }
    ]
  },
  {
    category: "For Barbers",
    questions: [
      {
        q: "How do I list my shop on TrimFlow?",
        a: "Click on 'List your business' in the navigation bar, create an account, and follow the steps to set up your shop profile, services, and availability. We'll review your application within 24 hours."
      },
      {
        q: "What are the fees for barbers?",
        a: "TrimFlow operates on a simple subscription model with no hidden commission on your bookings. This ensures you keep 100% of what you earn from your clients."
      }
    ]
  }
];

const FAQ = () => {
  React.useEffect(() => {
    document.title = "Frequently Asked Questions | TrimFlow";
  }, []);
  const [activeCategory, setActiveCategory] = useState("General");
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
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
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-8">
            How can we <span className="text-primary">help?</span>
          </h1>
          <div className="max-w-2xl mx-auto relative group">
            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
            <input 
              type="text" 
              placeholder="Search for questions..." 
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-5 pl-16 pr-6 focus:bg-white focus:text-slate-900 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all font-medium"
            />
          </div>
        </div>
      </section>

      {/* FAQ Categories & Questions */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Sidebar Categories */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-2">
              {faqs.map((cat) => (
                <button
                  key={cat.category}
                  onClick={() => {
                    setActiveCategory(cat.category);
                    setOpenIndex(null);
                  }}
                  className={`w-full text-left px-6 py-4 rounded-2xl font-bold transition-all ${
                    activeCategory === cat.category 
                      ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                      : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {cat.category}
                </button>
              ))}
            </div>
          </div>

          {/* Questions Accordion */}
          <div className="lg:col-span-3">
            <div className="space-y-4">
              {faqs.find(c => c.category === activeCategory).questions.map((faq, i) => (
                <div 
                  key={i} 
                  className={`bg-white rounded-3xl border transition-all duration-300 ${
                    openIndex === i ? 'border-primary shadow-xl shadow-primary/5' : 'border-slate-100'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(i)}
                    className="w-full text-left px-8 py-6 flex items-center justify-between gap-4"
                  >
                    <span className={`text-lg font-bold ${openIndex === i ? 'text-primary' : 'text-slate-900'}`}>
                      {faq.q}
                    </span>
                    <span className={`material-symbols-outlined transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-primary' : 'text-slate-400'}`}>
                      {openIndex === i ? 'remove' : 'add'}
                    </span>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === i ? 'max-h-96 opacity-100 pb-8 px-8' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-slate-600 leading-relaxed font-medium">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-8">
            <span className="material-symbols-outlined text-3xl font-bold">mail</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Still have questions?</h2>
          <p className="text-slate-500 font-medium mb-10 max-w-sm mx-auto text-lg leading-relaxed">
            Can't find the answer you're looking for? Please chat with our friendly team.
          </p>
          <button className="bg-primary text-white font-bold px-10 py-5 rounded-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-primary/30 active:scale-95">
            Get in touch
          </button>
        </div>
      </section>
    </div>
  );
};

export default FAQ;

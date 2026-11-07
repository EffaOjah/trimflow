import React from 'react';

const TermsOfService = () => {
  React.useEffect(() => {
    document.title = "Terms of Service | Kuttly";
  }, []);
  const lastUpdated = "March 11, 2026";

  const sections = [
    {
      id: "intro",
      title: "1. Introduction",
      content: "Welcome to Kuttly. These Terms of Service govern your use of our platform, including our website and mobile applications. By accessing or using Kuttly, you agree to be bound by these terms. If you do not agree, please do not use our services."
    },
    {
      id: "accounts",
      title: "2. User Accounts",
      content: "To use certain features of Kuttly, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate and complete information during registration."
    },
    {
      id: "booking",
      title: "3. Booking and Appointments",
      content: "Kuttly provides a platform for clients to book appointments with barbers. We do not provide grooming services ourselves. Barbers are independent professionals responsible for their own services, pricing, and availability. Clients agree to honor their bookings or provide timely cancellation as per the barber's specific policy."
    },
    {
      id: "payments",
      title: "4. Payments and Fees",
      content: "Payments for services may be handled through our third-party payment processors (e.g., Paystack). By using these services, you agree to the terms of the respective payment processor. Kuttly may charge subscription fees to barbers as outlined in their specific plan agreement."
    },
    {
      id: "conduct",
      title: "5. User Conduct",
      content: "Users agree not to use the platform for any unlawful purpose or to violate any local, state, or federal laws in Nigeria. Professionalism and mutual respect are expected from both barbers and clients at all times."
    },
    {
      id: "liability",
      title: "6. Limitation of Liability",
      content: "To the maximum extent permitted by Nigerian law, Kuttly shall not be liable for any indirect, incidental, or consequential damages arising out of your use of the platform or the services provided by barbers found through our marketplace."
    }
  ];

  return (
    <div className="bg-[#fafbff] min-h-screen">
      {/* Hero Section */}
      <section className="relative px-6 py-20 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[40%] h-full bg-primary/20 blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-[30%] h-full bg-blue-600/10 blur-[100px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Terms of <span className="text-primary">Service</span>
          </h1>
          <p className="text-slate-400 font-medium">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Sidebar Nav */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 px-2">On this page</h3>
              <nav className="space-y-1">
                {sections.map((section) => (
                  <a 
                    key={section.id}
                    href={`#${section.id}`}
                    className="block px-4 py-3 rounded-xl text-slate-600 font-bold hover:bg-slate-50 hover:text-primary transition-all text-sm"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Text Content */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <div className="prose prose-slate max-w-none">
                <div className="mb-12 p-8 bg-primary/5 rounded-3xl border border-primary/10">
                  <h3 className="text-lg font-bold text-primary mb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined">info</span>
                    Quick Summary
                  </h3>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    By using Kuttly, you're agreeing to our rules for booking, payments, and professional conduct. 
                    We connect you with barbers but aren't responsible for the haircut itself. 
                    Think of us as the digital bridge between style and talent.
                  </p>
                </div>

                <div className="space-y-16">
                  {sections.map((section) => (
                    <div key={section.id} id={section.id} className="scroll-mt-32">
                      <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">
                        {section.title}
                      </h2>
                      <p className="text-slate-600 text-lg leading-relaxed font-medium">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-20 pt-12 border-t border-slate-100 text-center">
                  <p className="text-slate-500 mb-8 font-medium">
                    Have questions about these terms?
                  </p>
                  <a 
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-8 py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
                  >
                    Contact Legal Team
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;

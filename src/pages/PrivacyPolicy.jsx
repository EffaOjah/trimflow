import React from 'react';

const PrivacyPolicy = () => {
  React.useEffect(() => {
    document.title = "Privacy Policy | Kuttly";
  }, []);
  const lastUpdated = "March 11, 2026";

  const sections = [
    {
      id: "collection",
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us, such as when you create an account, book an appointment, or contact us for support. This may include your name, email address, phone number, and location details in Nigeria."
    },
    {
      id: "usage",
      title: "2. How We Use Your Information",
      content: "We use the information we collect to provide, maintain, and improve our services, including to facilitate bookings between clients and barbers, process payments, and send technical notices and support messages."
    },
    {
      id: "sharing",
      title: "3. Sharing of Information",
      content: "We share information with barbers to facilitate your bookings. We do not sell your personal data to third parties. We may share information with service providers who perform services on our behalf, such as payment processing (e.g., Paystack)."
    },
    {
      id: "security",
      title: "4. Data Security",
      content: "We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access. However, no internet transmission is ever fully secure or error-free."
    },
    {
      id: "cookies",
      title: "5. Cookies",
      content: "We use cookies and similar technologies to track activity on our platform and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent."
    },
    {
      id: "rights",
      title: "6. Your Rights (NDPR)",
      content: "In accordance with the Nigeria Data Protection Regulation (NDPR), you have certain rights regarding your personal data, including the right to access, correct, or request the deletion of your information."
    },
    {
      id: "contact",
      title: "7. Contact Us",
      content: "If you have any questions about this Privacy Policy, please contact us at privacy@kuttly.com or through our Contact page."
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
            Privacy <span className="text-primary">Policy</span>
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
                    <span className="material-symbols-outlined">security</span>
                    Our Commitment
                  </h3>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    At Kuttly, your privacy is a top priority. We are committed to transparency in how we 
                    collect and handle your data, ensuring your grooming journey remains secure and trust-filled.
                  </p>
                </div>

                <div className="space-y-16">
                  {sections.map((section) => (
                    <div key={section.id} id={section.id} className="scroll-mt-32">
                      <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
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
                    Questions about your data?
                  </p>
                  <a 
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-8 py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
                  >
                    Contact Support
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

export default PrivacyPolicy;

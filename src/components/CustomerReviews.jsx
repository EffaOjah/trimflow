import React from 'react';
import { motion } from 'framer-motion';

const reviews = [
  {
    id: 1,
    name: "Tunde Adebayo",
    location: "Lekki, Lagos",
    date: "2 days ago",
    rating: 5,
    verified: true,
    text: "Finally, a way to see what the barber can actually do before I sit in the chair. The portfolio styles helped me choose the exact low taper I wanted, and the booking was seamless.",
    avatar: "/images/avatar-black-1.png"
  },
  {
    id: 2,
    name: "Chidi Okafor",
    location: "Wuse II, Abuja",
    date: "1 week ago",
    rating: 5,
    verified: true,
    text: "The fade my son got from the barber we booked through Kuttly was top notch. Having the appointment locked in meant zero waiting time on a busy Saturday.",
    avatar: "/images/avatar-black-2.png"
  },
  {
    id: 3,
    name: "Emeka Peters",
    location: "Port Harcourt",
    date: "3 weeks ago",
    rating: 5,
    verified: true,
    text: "Great experience overall. Found a local studio in GRA I never knew existed. The beard sculpt and hot towel treatment were sharp and professionally done.",
    avatar: "/images/avatar-black-3.png"
  },
];

const CustomerReviews = () => {
  return (
    <section className="w-full py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-2 block">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight font-heading">
              Trusted by customers
            </h2>
            <p className="text-slate-600 mt-2 text-base">
              Real reviews from clients who found their barbers on Kuttly.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
            <span className="material-symbols-outlined text-emerald-600 text-lg">verified</span>
            <span>100% verified customer bookings</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="flex flex-col h-full bg-white p-6 rounded-2xl border border-[#E5EAF2] shadow-subtle hover:shadow-card transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="size-11 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                    <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy text-sm font-heading">{review.name}</h4>
                    <p className="text-xs text-slate-500">{review.location}</p>
                  </div>
                </div>
                {review.verified && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    Verified
                  </span>
                )}
              </div>

              {/* Rating Stars */}
              <div className="flex text-amber-500 mb-3 gap-0.5">
                {[...Array(review.rating)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-sm"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                  >
                    star
                  </span>
                ))}
              </div>

              <p className="text-slate-600 text-sm leading-relaxed flex-grow">
                "{review.text}"
              </p>

              <div className="mt-4 pt-4 border-t border-[#E5EAF2] flex justify-between items-center text-xs text-slate-400">
                <span>{review.date}</span>
                <span className="text-slate-500 font-medium">Booked on Kuttly</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
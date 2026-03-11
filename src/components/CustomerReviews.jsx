import React from 'react';
import { motion } from 'framer-motion';

const reviews = [
  { id: 1, name: "Tunde Adebayo", location: "Lagos, Nigeria", date: "2 days ago", rating: 5, text: "Finally, a way to see what the barber can actually do before I sit in the chair. The gallery is amazing and the booking was seamless. Highly recommend!", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFM0Hram3YjqT7wXf4dRtGKypWXEIAePI9pWoKZRJiqnSUOO7IhBGI1frZZvy9gfXXNcJMQ_8MlD6Oc97-sE8RDqkRqyRpzCIqly_T3wYK-qTiBBk95r-TPtNV9zr4LwNT3ukRmNljiNi9wex7AbtEiqFkV9q7q6u1rQOJ_0_NhuWof0Ga1Gfko3QglqDdiTZdu-iYTmLNPvs9R1_68zkhoyHnB2UaE6qkz7rgUWXWxc9O0Ap2DjHOxAEl-6vpXr4Qx8gliSSR_TSx" },
  { id: 2, name: "Chidi Okafor", location: "Abuja, Nigeria", date: "1 week ago", rating: 5, text: "The fade my son got from the barber I found here was incredible. The 'How it Works' section made it so easy to follow.", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa_jDtrLhUd8exZdz1SL-hj0DoC984jjSC1wM92R0MjDRVzAexPWbIR812N0BT85nPdzRbGobJWckvOF9NjPIKfIRWl4D4LgWGJDgygDcjIMmRgB7MLLnOUP8YNw8pS9z_kJetEEsrsCPkPR9n_VN2WbRfa5ewZeFjd1G3TyrnfEzRc9YjDGBrzqfqj5zUc7kRYU60jto2pu9Fn8pkJxS0fQt3JWFAt7cXD8QapfrUzvFjMQ4GyGfr4ImP1eN-nTl1XoUal9EBOQC9" },
  { id: 3, name: "Emeka Peters", location: "Port Harcourt, Nigeria", date: "3 weeks ago", rating: 4.5, text: "Great experience overall. Found a local shop I never knew existed. The beard trim was sharp!", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzkn-HgsZX6jlZ_3mK_Eblrk4mgq-t_pVhsIK7jH2cq-r8Q4fywO0vlUsXqdQ7bGfC4NJPuTTaPd-qCPTlVOD2ObOMh3iiCHFCnAfDnyUVkDl9qlI3buI2DaeZ0n0LHZ-du4SKY-5e4xmBDrSaIBDzO4Q1a5yDQKw04grho87-URObcv4tbDV_HNfbHmJT7L39InJpch4BFVQJtZupraLotO34OAW2g140dx6dvdJ7-y27ygNHQKPgfm7LWzyUpBJ5VEJlSnTS7SfT" },
  { id: 4, name: "Ibrahim Musa", location: "Kano, Nigeria", date: "1 month ago", rating: 5, text: "TrimFlow is a game changer for the grooming industry in Nigeria. Transparent pricing and real portfolios.", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAqDqTekLGR65fo4RujszTZyxDfgQUBhZFmeQYAApNJYFXa18nwkLKq0XcjFN-hQwHp0E2oWFHZmcDyIXbEmoUXCHZGmMPRVJLP-17_efDi8GqBhFmeQ7--pjRxiQ_rTJ9lGzJ5ZC2aKti4X-FPaGLwhA6dkw0tW7SoqcaHDnC2htsVhrIYVKNKVHmbYmuiTAR7Zmt_HbSM4E0wTcks8djADtbqa17dluPFgDBgUhazacJdgH0sY-m_SG65sACIEWHEIy7Tr1OvKyeJ" },
];

const CustomerReviews = () => {
  return (
    <section className="w-full py-24 bg-[#f8fbff]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center md:items-end justify-between mb-16 gap-6 text-center md:text-left"
        >
          <div>
            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">Customer Reviews</h2>
            <p className="text-slate-500 font-medium">Real stories from people who found their perfect look on TrimFlow.</p>
          </div>
          <button className="text-primary font-bold uppercase text-xs tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform mb-2">
            View all reviews
            <span className="material-symbols-outlined">arrow_right_alt</span>
          </button>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, idx) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 + 0.3, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="flex flex-col h-full bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="size-12 rounded-full overflow-hidden bg-slate-100">
                <img src={`/images/avatar-black-${review.id}.png`} alt={review.name} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-widest leading-none mb-1">{review.name}</h4>
                <p className="text-[10px] text-slate-400 font-medium">{review.location}</p>
              </div>
            </div>
            <div className="flex text-amber-400 mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-sm fill-1" style={{ fontVariationSettings: '"FILL" 1' }}>
                  {i + 0.5 < review.rating ? 'star' : i < review.rating ? 'star' : 'star_outline'}
                </span>
              ))}
            </div>
            <p className="text-slate-600 leading-relaxed italic flex-grow">
              "{review.text}"
            </p>
            <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[10px]">location_on</span>
                {review.location}
              </span>
              <span>{review.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;

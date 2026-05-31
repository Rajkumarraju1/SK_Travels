import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Star, Quote, ShieldCheck } from 'lucide-react';

const Testimonials = () => {
  const { t } = useLanguage();

  const reviews = [
    {
      id: 1,
      authorKey: 't1Author',
      roleKey: 't1Role',
      textKey: 't1Text',
      rating: 5,
      date: 'May 2026'
    },
    {
      id: 2,
      authorKey: 't2Author',
      roleKey: 't2Role',
      textKey: 't2Text',
      rating: 5,
      date: 'April 2026'
    },
    {
      id: 3,
      authorKey: 't3Author',
      roleKey: 't3Role',
      textKey: 't3Text',
      rating: 5,
      date: 'May 2026'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-[#0D0D0D] relative border-b border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#D4AF37]">
            Client Stories
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('testimonialsTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('testimonialsSubtitle')}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-glass-card shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/5 flex flex-col justify-between items-start text-left hover:border-[#D4AF37]/35 group transition-all duration-300 relative"
            >
              {/* Quotation mark in top right */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#D4AF37]/5 group-hover:text-[#D4AF37]/10 transition-colors" />

              <div>
                {/* Gold Rating Stars */}
                <div className="flex text-[#D4AF37] gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5" fill="currentColor" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed mb-6 font-medium italic">
                  "{t(review.textKey)}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-auto pt-6 border-t border-white/5 w-full flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-white text-sm">
                    {t(review.authorKey)}
                  </span>
                  <span className="text-[10px] text-gray-500 font-semibold uppercase mt-0.5">
                    {t(review.roleKey)}
                  </span>
                </div>
                {/* Verified tag */}
                <div className="flex items-center gap-1 text-[8px] font-extrabold tracking-wider bg-green-500/10 text-green-500 px-2 py-0.5 rounded">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>VERIFIED</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

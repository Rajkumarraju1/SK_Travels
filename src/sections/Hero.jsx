import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, MessageCircle } from 'lucide-react';
import { calculatorRates } from '../data/calculatorRates';

const Hero = () => {
  const { t } = useLanguage();
  const phone = calculatorRates.config.primaryPhone;
  const whatsappUrl = `https://wa.me/${calculatorRates.config.whatsappPhone}?text=${encodeURIComponent('Hello SK Travels, I would like to book a trip with your White Ertiga service.')}`;

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-[95svh] flex items-center justify-center pt-24 pb-12 overflow-hidden bg-[#0D0D0D]">
      {/* Background Media & Gradients */}
      <div className="absolute inset-0 bg-cover bg-center" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,175,55,0.06)_0%,transparent_50%)] animate-slow-glow" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/40 via-[#0D0D0D]/70 to-[#0D0D0D]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Left Column */}
          <div className="lg:col-span-7 flex flex-col text-left items-start gap-6">
            {/* Trust Indicator Label */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 animate-[pulse_3s_infinite_ease-in-out]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#D4AF37]">
                {t('heroTagline')}
              </span>
            </div>

            {/* Main Headline */}
            <div className="flex flex-col">
              <h1 className="font-serif font-black text-5xl sm:text-6xl md:text-7xl leading-tight tracking-tight text-white mb-2">
                {t('heroTitle')}
              </h1>
              <h2 className="font-serif font-extrabold text-xl sm:text-2xl md:text-3xl text-gold-gradient tracking-wide leading-snug">
                {t('heroSubtitle')}
              </h2>
            </div>

            {/* Sub description */}
            <p className="font-sans text-sm sm:text-base text-gray-400 max-w-xl leading-relaxed">
              {t('heroDescription')}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-2">
              {/* WhatsApp CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-sans text-sm font-black uppercase tracking-wider shadow-[0_6px_25px_rgba(212,175,55,0.3)] hover:scale-103 hover:brightness-105 active:scale-100 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" fill="currentColor" />
                <span>{t('btnBookWhatsApp')}</span>
              </a>

              {/* Call Operator CTA */}
              <a
                href={`tel:${phone}`}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-[#D4AF37]/50 text-white font-sans text-sm font-bold uppercase tracking-wider bg-transparent hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] active:scale-100 transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>{t('btnCallNow')}</span>
              </a>
            </div>

            {/* Fast Quick scroll anchor */}
            <button
              onClick={() => handleScrollTo('calculator')}
              className="font-sans text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] border-b border-gray-800 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all pb-1 mt-4"
            >
              Estimate Fare &darr;
            </button>
          </div>

          {/* Vehicle Right Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Glowing Golden Circle Ambient Halo Behind Vehicle */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] animate-pulse pointer-events-none" />

            {/* Luxury Glass Frame wrapping Car Image */}
            <div className="relative p-2 rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)]">
              <img
                src="/ertiga.png"
                alt="SK Travels Luxury White Maruti Suzuki Ertiga"
                className="w-full max-w-md md:max-w-lg object-contain rounded-2xl transform hover:scale-103 transition-transform duration-500"
              />
              {/* Gold luxury border badge */}
              <div className="absolute -bottom-4 right-4 bg-[#050505] border border-[#D4AF37]/35 py-1.5 px-3 rounded-lg shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                <span className="text-[9px] font-extrabold tracking-widest text-[#D4AF37] uppercase">Premium White Ertiga</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

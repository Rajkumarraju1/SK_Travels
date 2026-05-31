import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { calculatorRates } from '../data/calculatorRates';

const ServiceAreas = () => {
  const { t } = useLanguage();

  const hubs = [
    { name: 'Nellore', region: 'Andhra Pradesh', isBase: true },
    { name: 'Tirupati', region: 'Andhra Pradesh', isBase: false },
    { name: 'Vijayawada', region: 'Andhra Pradesh', isBase: false },
    { name: 'Hyderabad', region: 'Telangana', isBase: false },
    { name: 'Chennai', region: 'Tamil Nadu', isBase: false },
    { name: 'Bangalore', region: 'Karnataka', isBase: false }
  ];

  const handleAreaClick = (city) => {
    const whatsappPhone = calculatorRates.config.whatsappPhone;
    const template = `Hello SK Travels, I would like to book a round-trip between Nellore and ${city}. Please share pricing details.`;
    const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(template)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="service-areas" className="py-20 bg-[#0A0A0A] relative border-b border-white/5">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#D4AF37]">
            Locations We Serve
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('areasTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('areasSubtitle')}
          </p>
        </div>

        {/* SEO Keywords Blurb */}
        <div className="max-w-3xl mx-auto text-center mb-16 px-4">
          <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-semibold">
            {t('areasSEOParagraph')}
          </p>
        </div>

        {/* Hubs Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
          {hubs.map((hub) => (
            <div
              key={hub.name}
              onClick={() => handleAreaClick(hub.name)}
              className="p-5 rounded-2xl bg-glass-card shadow-[0_10px_25px_rgba(0,0,0,0.5)] border border-white/5 flex flex-col justify-between items-start text-left hover:border-[#D4AF37]/35 cursor-pointer group transition-all duration-300 relative overflow-hidden"
            >
              {/* Highlight background shine */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent pointer-events-none animate-pulse" />

              <div>
                {/* Pin Icon */}
                <div className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-center mb-4 group-hover:border-[#D4AF37]/30 transition-colors">
                  <MapPin className={`w-4 h-4 ${hub.isBase ? 'text-[#D4AF37]' : 'text-gray-500 group-hover:text-[#D4AF37]'}`} />
                </div>

                {/* Hub Name */}
                <h3 className="font-serif font-black text-lg text-white mb-1">
                  {hub.name}
                </h3>

                {/* Region */}
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                  {hub.region}
                </span>
              </div>

              {/* Sub-label action */}
              <div className="mt-8 flex items-center gap-1.5 text-[8px] font-black uppercase tracking-widest text-gray-600 group-hover:text-[#D4AF37] transition-all">
                <span>Inquire Route</span>
                <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>

              {/* Base Location Badge */}
              {hub.isBase && (
                <div className="absolute top-2 right-2 bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 text-[8px] font-extrabold tracking-widest px-1.5 py-0.5 rounded uppercase">
                  HQ Hub
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;

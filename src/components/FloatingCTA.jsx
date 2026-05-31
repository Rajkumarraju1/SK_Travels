import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { calculatorRates } from '../data/calculatorRates';

const FloatingCTA = () => {
  const phone = calculatorRates.config.primaryPhone;
  const whatsappUrl = `https://wa.me/${calculatorRates.config.whatsappPhone}?text=${encodeURIComponent('Hello SK Travels, I would like to book a trip with your White Ertiga service.')}`;

  return (
    <div className="hidden lg:flex flex-col gap-4 fixed bottom-6 right-6 z-35">
      {/* Floating Phone CTA */}
      <a
        href={`tel:${phone}`}
        className="w-12 h-12 flex items-center justify-center rounded-full bg-[#0D0D0D] border border-[#D4AF37]/40 text-[#D4AF37] shadow-[0_4px_20px_rgba(0,0,0,0.8)] transition-all duration-300 hover:scale-110 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 group relative"
      >
        <span className="absolute right-14 bg-[#0D0D0D]/90 border border-[#D4AF37]/35 text-[10px] font-bold text-gray-200 tracking-wider uppercase px-2.5 py-1 rounded opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          Call Operator
        </span>
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp CTA */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black shadow-[0_6px_25px_rgba(212,175,55,0.3)] animate-gold-pulse transition-transform duration-300 hover:scale-110 group relative"
      >
        <span className="absolute right-14 bg-[#0D0D0D]/90 border border-[#D4AF37]/35 text-[10px] font-bold text-[#D4AF37] tracking-wider uppercase px-2.5 py-1 rounded opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          Chat WhatsApp
        </span>
        <MessageCircle className="w-5.5 h-5.5" fill="currentColor" />
      </a>
    </div>
  );
};

export default FloatingCTA;

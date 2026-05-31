import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { calculatorRates } from '../data/calculatorRates';

const StickyBar = () => {
  const { t } = useLanguage();
  const phone = calculatorRates.config.primaryPhone;
  const whatsappUrl = `https://wa.me/${calculatorRates.config.whatsappPhone}?text=${encodeURIComponent('Hello SK Travels, I would like to book a trip with your White Ertiga service.')}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-35 lg:hidden bg-[#0D0D0D]/90 backdrop-blur-md border-t border-[#D4AF37]/20 px-3 py-2.5 pb-safe shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        {/* Call Now Button */}
        <a
          href={`tel:${phone}`}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-[#D4AF37]/45 text-white font-sans text-xs font-bold uppercase tracking-wider bg-transparent active:bg-[#D4AF37]/10 transition-colors"
        >
          <Phone className="w-4 h-4 text-[#D4AF37]" />
          <span>{t('btnCallNow')}</span>
        </a>

        {/* Book WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-sans text-xs font-black uppercase tracking-wider shadow-[0_4px_15px_rgba(212,175,55,0.25)] active:brightness-95 transition-all"
        >
          <MessageCircle className="w-4 h-4" fill="currentColor" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

export default StickyBar;

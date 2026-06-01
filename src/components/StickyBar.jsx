import React, { useState } from 'react';
import { Phone, MessageCircle, X, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { calculatorRates } from '../data/calculatorRates';

const StickyBar = () => {
  const { t } = useLanguage();
  const [showCallMenu, setShowCallMenu] = useState(false);

  const primaryPhone = calculatorRates.config.primaryPhone;
  const secondaryPhone = calculatorRates.config.secondaryPhone;
  const primaryWhatsapp = calculatorRates.config.whatsappPhone;

  const whatsappUrl = `https://wa.me/${primaryWhatsapp}?text=${encodeURIComponent('Hello SK Travels, I would like to get a fare quote for my trip.')}`;

  return (
    <>
      {/* Sticky Bottom Actions Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-35 lg:hidden bg-[#0D0D0D]/90 backdrop-blur-md border-t border-[#D4AF37]/20 px-3 py-2.5 pb-safe shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {/* Call Menu Trigger Button */}
          <button
            onClick={() => setShowCallMenu(true)}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-[#D4AF37]/45 text-white font-sans text-xs font-bold uppercase tracking-wider bg-transparent active:bg-[#D4AF37]/10 transition-colors cursor-pointer"
          >
            <Phone className="w-4 h-4 text-[#D4AF37]" />
            <span>{t('btnCallNow')}</span>
          </button>

          {/* Book WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-sans text-xs font-black uppercase tracking-wider shadow-[0_4px_15px_rgba(212,175,55,0.25)] active:brightness-95 transition-all text-center"
          >
            <MessageCircle className="w-4 h-4" fill="currentColor" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Slide-Up Choice Call Selector Modal (Mobile Only) */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-all duration-300 ${
          showCallMenu ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setShowCallMenu(false)}
      >
        <div
          className={`absolute bottom-0 inset-x-0 bg-[#0F0F0F] rounded-t-3xl border-t border-[#D4AF37]/20 px-6 pt-5 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.9)] flex flex-col gap-5 transition-transform duration-300 transform ${
            showCallMenu ? 'translate-y-0' : 'translate-y-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Menu Header */}
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <span className="font-serif font-extrabold text-sm text-[#D4AF37] tracking-wider uppercase">
              Call SK Travels
            </span>
            <button
              onClick={() => setShowCallMenu(false)}
              className="p-1 rounded-full bg-white/5 border border-white/5 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Dialing Options List */}
          <div className="flex flex-col gap-3">
            {/* Primary Option */}
            <a
              href={`tel:${primaryPhone}`}
              onClick={() => setShowCallMenu(false)}
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between group active:bg-[#D4AF37]/10 active:border-[#D4AF37]/40 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20">
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-black uppercase text-[#D4AF37] tracking-wider">Primary Route</span>
                  <span className="text-sm font-bold text-white tracking-wide">+91 8309560579</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-600 group-active:text-[#D4AF37]" />
            </a>

            {/* Secondary Option */}
            <a
              href={`tel:${secondaryPhone}`}
              onClick={() => setShowCallMenu(false)}
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between group active:bg-[#D4AF37]/10 active:border-[#D4AF37]/40 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] flex items-center justify-center border border-white/5 group-hover:border-[#D4AF37]/30 transition-colors">
                  <Phone className="w-4 h-4 text-gray-300 group-hover:text-[#D4AF37]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-wider">Secondary Backup</span>
                  <span className="text-sm font-bold text-white tracking-wide">+91 8096223635</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-600 group-active:text-[#D4AF37]" />
            </a>
          </div>

          {/* Direct Cancel Button */}
          <button
            onClick={() => setShowCallMenu(false)}
            className="w-full py-3.5 rounded-xl border border-white/5 text-xs text-gray-400 uppercase tracking-wider font-semibold bg-white/[0.01] hover:text-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  );
};

export default StickyBar;

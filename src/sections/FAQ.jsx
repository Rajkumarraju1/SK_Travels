import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    { qKey: 'faqQ1', aKey: 'faqA1' },
    { qKey: 'faqQ2', aKey: 'faqA2' },
    { qKey: 'faqQ3', aKey: 'faqA3' },
    { qKey: 'faqQ4', aKey: 'faqA4' },
    { qKey: 'faqQ5', aKey: 'faqA5' }
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#0A0A0A] relative border-b border-white/5">
      <div className="absolute inset-y-0 right-0 w-80 bg-[radial-gradient(circle_at_right,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#D4AF37]">
            {t('navFaq')}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('faqTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('faqSubtitle')}
          </p>
        </div>

        {/* Accordions Wrapper */}
        <div className="flex flex-col gap-4">
          {faqData.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-glass-card shadow-sm border border-white/5 overflow-hidden transition-all duration-300 hover:border-[#D4AF37]/20"
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left focus:outline-none transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`w-4 h-4 shrink-0 transition-colors ${isOpen ? 'text-[#D4AF37]' : 'text-gray-500'}`} />
                    <span className="font-sans text-xs sm:text-sm font-bold text-white leading-relaxed">
                      {t(faq.qKey)}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 text-[#D4AF37] shrink-0 transform rotate-180 transition-transform duration-300" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500 shrink-0 transition-transform duration-300" />
                  )}
                </button>

                {/* Accordion Expandable Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-60 border-t border-white/5' : 'max-h-0'
                  }`}
                >
                  <div className="p-5 font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-medium bg-[#0D0D0D]/30 text-left">
                    {t(faq.aKey)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

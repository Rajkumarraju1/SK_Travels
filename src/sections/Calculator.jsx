import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { calculatorRates } from '../data/calculatorRates';
import { Calculator as CalcIcon, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

const Calculator = () => {
  const { t } = useLanguage();
  const [fromLoc, setFromLoc] = useState('');
  const [toLoc, setToLoc] = useState('');
  const [tripType, setTripType] = useState('outstation'); // outstation, local, airport
  const [isCalculated, setIsCalculated] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCalculate = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsCalculated(false);

    // Validate inputs
    if (tripType !== 'local' && (!fromLoc.trim() || !toLoc.trim())) {
      setErrorMessage(t('calcErrorFields'));
      return;
    }

    setIsCalculated(true);
  };

  const handleBookNow = () => {
    let messageText = '';
    const whatsappPhone = calculatorRates.config.whatsappPhone;
    const typeLabel = tripType === 'local' 
      ? 'Local City Ride' 
      : tripType === 'airport' 
        ? 'Airport Transfer' 
        : 'Outstation Trip';

    if (tripType === 'local') {
      messageText = `Hello SK Travels,\nI would like to get a fare quote for my Local City Ride.\nTrip Details:\n- Package: Full Day (8 Hours / 80 Kilometers)\n- Date: \n- Passengers: \nThank you!`;
    } else {
      messageText = `Hello SK Travels,\nI would like to get a fare quote for my ${typeLabel}.\nTrip Details:\n- Pickup Location: ${fromLoc}\n- Drop Location: ${toLoc}\n- Travel Date: \n- Passengers: \nThank you!`;
    }

    const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(messageText)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="calculator" className="py-20 bg-[#0D0D0D] relative overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-12">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">
            <CalcIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4AF37]">{t('calcTitle')}</span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('calcTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('calcSubtitle')}
          </p>
        </div>

        {/* Calculator Premium Container */}
        <div className="p-6 sm:p-10 rounded-3xl bg-glass-card shadow-[0_15px_40px_rgba(0,0,0,0.6)] relative overflow-hidden border border-[#D4AF37]/15">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent pointer-events-none" />
          
          <form onSubmit={handleCalculate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Trip Type Select (Full Width) */}
            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                {t('calcTripType')}
              </label>
              <select
                value={tripType}
                onChange={(e) => {
                  setTripType(e.target.value);
                  setIsCalculated(false);
                  setErrorMessage('');
                  if (e.target.value === 'local') {
                    setFromLoc('Nellore Local');
                    setToLoc('Nellore Town');
                  } else {
                    setFromLoc('');
                    setToLoc('');
                  }
                }}
                className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]/50 font-medium transition-colors"
              >
                <option value="outstation">{t('calcTypeOutstation')}</option>
                <option value="local">{t('calcTypeLocal')}</option>
                <option value="airport">{t('calcTypeAirport')}</option>
              </select>
            </div>

            {/* Inputs - conditional on local */}
            {tripType !== 'local' && (
              <>
                {/* From Location */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                    {t('calcFrom')}
                  </label>
                  <input
                    type="text"
                    required
                    value={fromLoc}
                    onChange={(e) => {
                      setFromLoc(e.target.value);
                      setIsCalculated(false);
                    }}
                    placeholder={t('calcFromPlaceholder')}
                    className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]/50 placeholder-gray-600 transition-colors"
                  />
                </div>

                {/* To Location */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                    {t('calcTo')}
                  </label>
                  <input
                    type="text"
                    required
                    value={toLoc}
                    onChange={(e) => {
                      setToLoc(e.target.value);
                      setIsCalculated(false);
                    }}
                    placeholder={t('calcToPlaceholder')}
                    className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]/50 placeholder-gray-600 transition-colors"
                  />
                </div>
              </>
            )}

            {/* Error Message */}
            {errorMessage && (
              <div className="md:col-span-2 text-xs font-bold text-red-500">
                {errorMessage}
              </div>
            )}

            {/* Calculate Action */}
            <div className="md:col-span-2 flex items-center justify-center mt-2">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-[#D4AF37]/45 text-[#D4AF37] font-sans text-xs font-extrabold uppercase tracking-wider bg-[#D4AF37]/5 hover:bg-[#D4AF37] hover:text-black active:scale-98 transition-all duration-300"
              >
                {t('btnGetEstimate')}
              </button>
            </div>
          </form>

          {/* Inquiry Redirection Frame */}
          {isCalculated && (
            <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center justify-center text-center gap-5 animate-[fadeIn_0.5s_ease-out]">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>Quote Request Ready</span>
              </div>
              
              {/* Route Summary */}
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 px-6 py-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs font-semibold text-gray-300 shadow-inner">
                <span>{fromLoc}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] hidden sm:block" />
                <span>{toLoc}</span>
                <span className="text-[10px] bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-0.5 rounded uppercase pl-1.5 pr-1.5 font-bold">
                  {tripType === 'local' ? 'Local' : tripType === 'airport' ? 'Airport' : 'Outstation'}
                </span>
              </div>

              {/* Inquiry Explanation */}
              <p className="font-sans text-xs text-gray-400 max-w-md leading-relaxed font-medium">
                Pralayakaveri Sravan Kumar will provide a custom budget estimate based on exact highway tolls, interstate permit fees, and specific timings.
              </p>

              {/* Book WhatsApp with parameters */}
              <button
                onClick={handleBookNow}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-sans text-xs font-black uppercase tracking-wider shadow-[0_5px_20px_rgba(212,175,55,0.25)] hover:scale-103 active:scale-100 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" fill="currentColor" />
                <span>Get Fare Quote on WhatsApp</span>
              </button>

              {/* Calculator disclaimer */}
              <p className="font-sans text-[10px] text-gray-600 max-w-lg leading-relaxed mt-1 italic">
                {t('calcDisclaimer')}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Calculator;

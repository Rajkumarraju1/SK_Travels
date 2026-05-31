import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Check, Shield, Award, Users, Star, Eye } from 'lucide-react';

const Fleet = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('exterior'); // exterior, interior

  const features = [
    { nameKey: 'featureSeater', descKey: 'featureSeaterDesc' },
    { nameKey: 'featureAC', descKey: 'featureACDesc' },
    { nameKey: 'featureSeats', descKey: 'featureSeatsDesc' },
    { nameKey: 'featureLuggage', descKey: 'featureLuggageDesc' },
    { nameKey: 'featureSound', descKey: 'featureSoundDesc' },
    { nameKey: 'featureLongDist', descKey: 'featureLongDistDesc' },
  ];

  return (
    <section id="fleet" className="py-20 bg-[#0A0A0A] relative border-b border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#D4AF37]">
            {t('navFleet')}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('fleetTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('fleetSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Interactive Image Gallery Column (Left/Right) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Elegant Tab Switcher */}
            <div className="flex rounded-full bg-white/[0.02] border border-white/5 p-1 max-w-xs mx-auto lg:mx-0">
              <button
                onClick={() => setActiveTab('exterior')}
                className={`flex-1 py-2 px-6 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === 'exterior'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Exterior View
              </button>
              <button
                onClick={() => setActiveTab('interior')}
                className={`flex-1 py-2 px-6 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === 'interior'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Interior Cabin
              </button>
            </div>

            {/* Display Screen Frame */}
            <div className="relative p-3 rounded-3xl bg-glass-card shadow-[0_20px_50px_rgba(0,0,0,0.7)] border border-white/5 overflow-hidden group">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-black flex items-center justify-center relative">
                {activeTab === 'exterior' ? (
                  <img
                    src="/ertiga.png"
                    alt="Maruti Suzuki Ertiga White Exterior"
                    className="w-full h-full object-contain p-2 transform scale-102 group-hover:scale-105 transition-all duration-700"
                  />
                ) : (
                  <img
                    src="/ertiga_interior.png"
                    alt="Maruti Suzuki Ertiga Interior Cabin"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-all duration-700"
                  />
                )}
                
                {/* Floating Preview Eye */}
                <div className="absolute inset-0 bg-black/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#D4AF37] text-black font-sans text-[10px] font-black uppercase tracking-widest shadow-lg">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Luxury View</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Column */}
          <div className="lg:col-span-6 flex flex-col text-left items-start gap-6">
            <h3 className="font-serif font-extrabold text-2xl text-[#D4AF37]">
              Maruti Suzuki Ertiga (White Color)
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-medium">
              {t('fleetDesc')}
            </p>

            {/* Features check grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-2">
              {features.map((feature) => (
                <div
                  key={feature.nameKey}
                  className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex flex-col gap-1 text-left"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 border border-[#D4AF37]/25">
                      <Check className="w-3 h-3 text-[#D4AF37]" strokeWidth={3} />
                    </div>
                    <span className="font-sans text-xs font-black text-white uppercase tracking-wider">
                      {t(feature.nameKey)}
                    </span>
                  </div>
                  <p className="font-sans text-[10px] text-gray-500 pl-7 leading-relaxed font-medium">
                    {t(feature.descKey)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;

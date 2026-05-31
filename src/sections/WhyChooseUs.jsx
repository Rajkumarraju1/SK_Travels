import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, Heart, Sparkles, UserCheck, HelpCircle, Star } from 'lucide-react';

const WhyChooseUs = () => {
  const { t } = useLanguage();

  const trustBadges = [
    {
      id: 'safe',
      icon: <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />,
      titleKey: 'whySafeTitle',
      descKey: 'whySafeDesc',
    },
    {
      id: 'driver',
      icon: <UserCheck className="w-6 h-6 text-[#D4AF37]" />,
      titleKey: 'whyDriverTitle',
      descKey: 'whyDriverDesc',
    },
    {
      id: 'clean',
      icon: <Sparkles className="w-6 h-6 text-[#D4AF37]" />,
      titleKey: 'whyCleanTitle',
      descKey: 'whyCleanDesc',
    },
    {
      id: 'family',
      icon: <Heart className="w-6 h-6 text-[#D4AF37]" />,
      titleKey: 'whyFamilyTitle',
      descKey: 'whyFamilyDesc',
    },
    {
      id: 'support',
      icon: <HelpCircle className="w-6 h-6 text-[#D4AF37]" />,
      titleKey: 'whySupportTitle',
      descKey: 'whySupportDesc',
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-[#0D0D0D] relative border-b border-white/5">
      <div className="absolute inset-y-0 left-0 w-80 bg-[radial-gradient(circle_at_left,rgba(212,175,55,0.03)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#D4AF37]">
            {t('navWhyUs')}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('whyTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('whySubtitle')}
          </p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {trustBadges.map((badge, idx) => (
            <div
              key={badge.id}
              className={`p-6 rounded-2xl bg-glass-card shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/5 flex flex-col items-start text-left justify-between group hover:border-[#D4AF37]/35 transition-all duration-300 relative overflow-hidden ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto lg:max-w-none lg:mx-0' : ''
              }`}
            >
              {/* Gold light shine */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#D4AF37]/3 blur-lg group-hover:bg-[#D4AF37]/6 transition-colors pointer-events-none" />

              <div className="flex flex-col gap-4">
                {/* Icon box with outline */}
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center shrink-0 group-hover:border-[#D4AF37]/35 transition-colors">
                  {badge.icon}
                </div>

                {/* Title */}
                <h3 className="font-serif font-bold text-base text-white group-hover:text-[#D4AF37] transition-colors">
                  {t(badge.titleKey)}
                </h3>

                {/* Blurb */}
                <p className="font-sans text-xs text-gray-400 leading-relaxed font-medium">
                  {t(badge.descKey)}
                </p>
              </div>

              {/* Verified Trust Stamp */}
              <div className="mt-6 flex items-center gap-1 text-[8px] font-black uppercase tracking-widest text-gray-600 group-hover:text-[#D4AF37]/60 transition-colors">
                <Star className="w-2.5 h-2.5" fill="currentColor" />
                <span>Verified Service Badge</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

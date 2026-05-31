import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Award, Shield, Eye, Heart } from 'lucide-react';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-[#0D0D0D] relative border-b border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#D4AF37]">
            {t('navAbout')}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('aboutTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('aboutSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content Column */}
          <div className="lg:col-span-7 flex flex-col text-left items-start gap-6">
            <h3 className="font-serif font-black text-2xl sm:text-3xl text-white">
              Pioneering Premium Travels in Nellore
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-medium">
              {t('aboutMainParagraph')}
            </p>

            {/* Core Values Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-2">
              {/* Mission */}
              <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20 shrink-0">
                    <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </div>
                  <span className="font-sans text-xs font-black text-white uppercase tracking-wider">
                    {t('aboutMissionTitle')}
                  </span>
                </div>
                <p className="font-sans text-[10px] text-gray-500 leading-relaxed font-medium pl-8">
                  {t('aboutMissionDesc')}
                </p>
              </div>

              {/* Safety & Trust */}
              <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20 shrink-0">
                    <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </div>
                  <span className="font-sans text-xs font-black text-white uppercase tracking-wider">
                    {t('aboutSafetyTitle')}
                  </span>
                </div>
                <p className="font-sans text-[10px] text-gray-500 leading-relaxed font-medium pl-8">
                  {t('aboutSafetyDesc')}
                </p>
              </div>
            </div>
          </div>

          {/* Graphical Frame Column (Right) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Visual Gold Mesh Frame */}
            <div className="relative p-8 rounded-3xl bg-glass-card shadow-2xl border border-white/5 w-full max-w-sm overflow-hidden flex flex-col gap-6 text-left">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent pointer-events-none" />

              <h4 className="font-serif font-bold text-[#D4AF37] text-lg uppercase tracking-wider border-b border-white/5 pb-3">
                Business Information
              </h4>

              {/* Owner and Base details */}
              <ul className="flex flex-col gap-4 text-xs font-medium">
                <li className="flex flex-col gap-0.5">
                  <span className="text-gray-600 uppercase text-[9px] font-black tracking-wider">Company Brand</span>
                  <span className="text-white font-serif font-extrabold text-sm">SK Travels</span>
                </li>
                <li className="flex flex-col gap-0.5">
                  <span className="text-gray-600 uppercase text-[9px] font-black tracking-wider">{t('ownerLabel')}</span>
                  <span className="text-white font-serif font-extrabold text-sm">Pralayakaveri Sravan Kumar</span>
                </li>
                <li className="flex flex-col gap-0.5">
                  <span className="text-gray-600 uppercase text-[9px] font-black tracking-wider">Dedicated Fleet</span>
                  <span className="text-white font-semibold">White Maruti Suzuki Ertiga (7-Seater)</span>
                </li>
                <li className="flex flex-col gap-0.5">
                  <span className="text-gray-600 uppercase text-[9px] font-black tracking-wider">{t('addressLabel')}</span>
                  <span className="text-white font-semibold">{t('addressValue')}</span>
                </li>
              </ul>

              {/* Gold luxury stamp */}
              <div className="mt-4 py-2 px-4 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#D4AF37] fill-current" />
                <span className="text-[9px] font-extrabold tracking-widest text-[#D4AF37] uppercase">Premium Local Service</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

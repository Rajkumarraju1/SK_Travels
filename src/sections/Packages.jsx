import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Plane, Compass, Navigation, Heart, Users, Building, CheckCircle2, MessageCircle } from 'lucide-react';
import { calculatorRates } from '../data/calculatorRates';

const Packages = () => {
  const { t } = useLanguage();

  const packagesData = [
    {
      id: 'airport',
      nameKey: 'pkgAirportName',
      descKey: 'pkgAirportDetails',
      icon: <Plane className="w-6 h-6 text-[#D4AF37]" />,
      benefits: ['Nellore to Airport transfers', '24/7 punctual pickup schedules', 'Comfortable White Ertiga', 'Stress-free luggage handling'],
      whatsappTemplate: 'Hello SK Travels, I would like to get a fare quote for my Airport Pickup & Drop trip.'
    },
    {
      id: 'local',
      nameKey: 'pkgLocalName',
      descKey: 'pkgLocalDetails',
      icon: <Navigation className="w-6 h-6 text-[#D4AF37]" />,
      benefits: ['Full day local town packages', 'Spotless, sanitized AC cabin', 'Ideal for family events & shopping', 'Owner-driver navigation ease'],
      whatsappTemplate: 'Hello SK Travels, I would like to get a fare quote for my Local City Ride.'
    },
    {
      id: 'outstation',
      nameKey: 'pkgOutstationName',
      descKey: 'pkgOutstationDetails',
      icon: <Compass className="w-6 h-6 text-[#D4AF37]" />,
      benefits: ['Flexible intercity round-trips', '6 passenger spacious seating', 'Safe interstate highway driving', 'Flexible rest breaks on demand'],
      whatsappTemplate: 'Hello SK Travels, I would like to get a fare quote for my Outstation Trip.'
    },
    {
      id: 'family',
      nameKey: 'pkgFamilyName',
      descKey: 'pkgFamilyDetails',
      icon: <Users className="w-6 h-6 text-[#D4AF37]" />,
      benefits: ['Generous 7-seater space', 'Safe, comfortable driving speeds', 'Perfect for tours & holidays', 'Odor-free, fresh cabin air'],
      whatsappTemplate: 'Hello SK Travels, I would like to get a fare quote for my Family Tour & Holiday trip.'
    },
    {
      id: 'corporate',
      nameKey: 'pkgCorporateName',
      descKey: 'pkgCorporateDetails',
      icon: <Building className="w-6 h-6 text-[#D4AF37]" />,
      benefits: ['Strict schedule adherence', 'Polite, professional operator', 'Comfortable business class feel', 'Corporate billing options ready'],
      whatsappTemplate: 'Hello SK Travels, I would like to get a fare quote for my Corporate Travel requirements.'
    },
    {
      id: 'wedding',
      nameKey: 'pkgWeddingName',
      descKey: 'pkgWeddingDetails',
      icon: <Heart className="w-6 h-6 text-[#D4AF37]" />,
      benefits: ['Premium wedding transport block', 'Decorated vehicle custom options', 'Multiple guest stop schedules', 'Priority booking dates lock'],
      whatsappTemplate: 'Hello SK Travels, I would like to get a fare quote for my Wedding & Event transportation.'
    }
  ];

  const handleBookPackage = (template) => {
    const whatsappPhone = calculatorRates.config.whatsappPhone;
    const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(template)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="packages" className="py-20 bg-[#0A0A0A] relative border-t border-b border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#D4AF37]">
            {t('navPackages')}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('packagesTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('packagesSubtitle')}
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packagesData.map((pkg) => (
            <div
              key={pkg.id}
              className="p-6 rounded-2xl bg-glass-card shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-[#D4AF37]/10 flex flex-col justify-between group hover:border-[#D4AF37]/35 transition-all duration-300 relative overflow-hidden"
            >
              {/* Highlight background lines */}
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#D4AF37]/5 blur-xl group-hover:bg-[#D4AF37]/10 transition-colors pointer-events-none" />

              <div>
                {/* Header Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center">
                    {pkg.icon}
                  </div>
                  <span className="text-[8px] font-extrabold tracking-widest text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors uppercase">
                    Ertiga MPV
                  </span>
                </div>

                {/* Package Name */}
                <h3 className="font-serif font-bold text-lg text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {t(pkg.nameKey)}
                </h3>

                {/* Detailed description */}
                <p className="font-sans text-xs text-gray-500 leading-relaxed mb-6">
                  {t(pkg.descKey)}
                </p>

                {/* Features List */}
                <ul className="flex flex-col gap-2.5 mb-8">
                  {pkg.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-left">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="text-[11px] font-medium text-gray-400">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Inquiry Action */}
              <div className="mt-auto pt-4">
                <button
                  onClick={() => handleBookPackage(pkg.whatsappTemplate)}
                  className="w-full py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 border border-[#D4AF37]/45 text-[#D4AF37] font-sans text-xs font-black uppercase tracking-wider bg-[#D4AF37]/5 group-hover:bg-gradient-to-r group-hover:from-[#D4AF37] group-hover:to-[#AA7C11] group-hover:text-black group-hover:border-transparent transition-all duration-300 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" fill="currentColor" />
                  <span>{t('btnGetFareQuote')}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;

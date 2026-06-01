import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import Logo from './Logo';
import { Phone, Mail, MapPin, Star, Heart } from 'lucide-react';
import { calculatorRates } from '../data/calculatorRates';

const Footer = () => {
  const { t } = useLanguage();
  const phone = calculatorRates.config.primaryPhone;
  const secondaryPhone = calculatorRates.config.secondaryPhone;

  const quickLinks = [
    { id: 'hero', labelKey: 'navHome' },
    { id: 'services', labelKey: 'navServices' },
    { id: 'fleet', labelKey: 'navFleet' },
    { id: 'packages', labelKey: 'navPackages' },
    { id: 'why-us', labelKey: 'navWhyUs' },
    { id: 'faq', labelKey: 'navFaq' },
  ];

  const serviceHubs = ['Nellore', 'Tirupati', 'Vijayawada', 'Hyderabad', 'Chennai', 'Bangalore'];

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="relative bg-[#050505] border-t border-[#D4AF37]/15 pt-16 pb-24 lg:pb-8 text-gray-400 font-sans">
      {/* Background ambient glow */}
      <div className="absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(circle_at_bottom,rgba(212,175,55,0.04)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info & Google Reviews Badge */}
          <div className="flex flex-col gap-6">
            <Logo className="h-10 sm:h-12" />
            <p className="text-xs leading-relaxed text-gray-500">
              {t('heroDescription')}
            </p>
            {/* Elegant Trust Google Reviews Badge */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2 max-w-xs shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center gap-1.5">
                <span className="font-sans font-bold text-sm text-white">Google Rating</span>
                <span className="text-[10px] bg-[#D4AF37]/10 text-[#D4AF37] font-extrabold px-1.5 py-0.5 rounded">Trust Badge</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="font-serif font-black text-xl text-white">4.9</span>
                <div className="flex text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5" fill="currentColor" />
                  ))}
                </div>
                <span className="text-xs text-gray-500 pl-1">(120+ reviews)</span>
              </div>
              <p className="text-[10px] text-gray-600 font-medium">Verified local passenger reviews from AP/Telangana travelers.</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-[0.2em] mb-6">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleScrollTo(link.id)}
                    className="text-xs font-semibold hover:text-[#D4AF37] transition-colors duration-200 uppercase text-left"
                  >
                    {t(link.labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Major Service Areas SEO List */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-[0.2em] mb-6">
              Service Areas
            </h4>
            <ul className="grid grid-cols-2 gap-3">
              {serviceHubs.map((city) => (
                <li key={city} className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-[#D4AF37] transition-colors">
                  <MapPin className="w-3 h-3 text-[#D4AF37]/50" />
                  <span>{city} Travels</span>
                </li>
              ))}
            </ul>
            <p className="text-[10px] text-gray-600 mt-4 leading-relaxed font-medium">
              Daily intercity outstations, airport drops, and wedding tours from Nellore.
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-[0.2em] mb-6">
              Office Details
            </h4>
            <ul className="flex flex-col gap-4 text-xs">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-white font-semibold">SK Travels Hub</span>
                  <span className="text-gray-500 font-medium">Nellore, Andhra Pradesh, India</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[8px] uppercase tracking-wider text-gray-600 font-bold">Primary</span>
                    <a href={`tel:${phone}`} className="hover:text-white font-bold tracking-wider text-xs text-gray-300">
                      +91 8309560579
                    </a>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[8px] uppercase tracking-wider text-gray-600 font-bold">Secondary</span>
                    <a href={`tel:${secondaryPhone}`} className="hover:text-white font-bold tracking-wider text-xs text-gray-300">
                      +91 8096223635
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-gray-500 font-medium">For details and schedules:</span>
                  <a href="mailto:sravankumar766481@gmail.com" className="text-white font-semibold hover:text-[#D4AF37] transition-colors">
                    sravankumar766481@gmail.com
                  </a>
                </div>
              </li>

            </ul>
          </div>
        </div>

        {/* Base Copyright Info */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-[10px] font-semibold text-gray-600 tracking-wider">
            &copy; {new Date().getFullYear()} SK Travels. All Rights Reserved. Built with Luxury.
          </p>
          <p className="text-[10px] font-semibold text-gray-600 flex items-center gap-1 tracking-wider">
            Owner & Operator: <span className="text-[#D4AF37] font-extrabold">{t('ownerLabel')} Pralayakaveri Sravan Kumar</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

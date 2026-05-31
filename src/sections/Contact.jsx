import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, MessageCircle, MapPin, Mail, AlertTriangle } from 'lucide-react';
import { calculatorRates } from '../data/calculatorRates';

const Contact = () => {
  const { t } = useLanguage();
  const phone = calculatorRates.config.primaryPhone;
  const whatsappPhone = calculatorRates.config.whatsappPhone;
  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent('Hello SK Travels, I would like to book a trip with your White Ertiga service.')}`;

  return (
    <section id="contact" className="py-20 bg-[#0A0A0A] relative border-b border-white/5">
      <div className="absolute inset-y-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_right,rgba(212,175,55,0.03)_0%,transparent_60%)] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#D4AF37]">
            {t('navContact')}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('contactTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('contactSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details Grid (Left) */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <h3 className="font-serif font-bold text-2xl text-white">
              {t('contactDetails')}
            </h3>

            {/* Address */}
            <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-4 items-start">
              <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-600 uppercase font-black tracking-wider">Office Location Hub</span>
                <span className="text-sm font-semibold text-white">SK Travels Base</span>
                <span className="text-xs text-gray-400 font-medium">Nellore, Andhra Pradesh, India</span>
              </div>
            </div>

            {/* Phone/WhatsApp Primary */}
            <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-4 items-start relative overflow-hidden group hover:border-[#D4AF37]/30 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/3 rounded-full blur-xl pointer-events-none" />
              <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
              <div className="flex flex-col gap-2 w-full">
                <span className="text-[10px] text-gray-600 uppercase font-black tracking-wider">{t('primaryContact')}</span>
                <span className="text-xs text-gray-400 font-medium">Available 24/7 for bookings & calls:</span>
                <div className="flex flex-col sm:flex-row gap-3 w-full mt-1">
                  {/* Phone CTA */}
                  <a
                    href={`tel:${phone}`}
                    className="flex-1 py-2.5 px-4 rounded-xl border border-[#D4AF37]/35 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-sans text-xs font-bold uppercase tracking-wider text-center transition-all duration-300"
                  >
                    +91 8309560579
                  </a>
                  {/* WhatsApp CTA */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-sans text-xs font-black uppercase tracking-wider text-center transition-all duration-300 shadow-md"
                  >
                    WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-4 items-start">
              <AlertTriangle className="w-5 h-5 text-gray-600 shrink-0 mt-1" />
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-600 uppercase font-black tracking-wider">{t('emergencyContact')}</span>
                <span className="text-xs text-gray-500 font-bold uppercase mt-1 italic">
                  {t('emergencyPlaceholder')}
                </span>
              </div>
            </div>
          </div>

          {/* Premium CSS Map Visual (Right) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Elegant glassmorphic map outline container */}
            <a
              href="https://maps.google.com/?q=Nellore,+Andhra+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-3xl bg-glass-card shadow-2xl border border-white/5 overflow-hidden relative group block"
            >
              {/* Graphic premium stylized grid mapping */}
              <div className="aspect-[16/9] w-full rounded-2xl bg-[#080808] border border-white/5 relative flex items-center justify-center overflow-hidden">
                {/* CSS grid overlay representing street grids */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:20px_20px] opacity-75" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.01)_2px,transparent_2px),linear-gradient(90deg,rgba(212,175,55,0.01)_2px,transparent_2px)] bg-[size:100px_100px] opacity-70" />

                {/* Simulated luxury radar rings */}
                <div className="absolute w-48 h-48 rounded-full border border-[#D4AF37]/5 animate-ping duration-[4000ms] pointer-events-none" />
                <div className="absolute w-24 h-24 rounded-full border border-[#D4AF37]/10 animate-ping duration-[3000ms] pointer-events-none" />

                {/* Central Gold Location Pin */}
                <div className="relative flex flex-col items-center gap-1.5 animate-bounce">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] flex items-center justify-center shadow-lg border border-black/30">
                    <MapPin className="w-3.5 h-3.5 text-black" fill="currentColor" />
                  </div>
                  {/* Pin pulsing base */}
                  <div className="w-2.5 h-0.5 rounded-full bg-[#D4AF37] shadow-xl animate-pulse" />
                </div>

                {/* Styled City Tag */}
                <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-[#0D0D0D]/95 border border-[#D4AF37]/25 flex flex-col text-left shadow-lg">
                  <span className="text-[8px] font-black uppercase tracking-widest text-[#D4AF37]">Operating Center</span>
                  <span className="text-xs font-black text-white mt-0.5">Nellore Town, AP</span>
                </div>

                {/* Open Map Trigger Indicator */}
                <div className="absolute inset-0 bg-black/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="px-4 py-2 rounded-full border border-[#D4AF37] bg-black text-[#D4AF37] font-sans text-xs font-extrabold uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Navigate on Google Maps</span>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

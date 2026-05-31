import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Plane, Compass, MapPin, Building, Users, Heart, MessageCircle } from 'lucide-react';
import { calculatorRates } from '../data/calculatorRates';

const Services = () => {
  const { t } = useLanguage();

  const servicesData = [
    {
      id: 'airport',
      titleKey: 'serviceAirportTitle',
      descKey: 'serviceAirportDesc',
      icon: <Plane className="w-6 h-6 text-[#D4AF37]" />,
      whatsappTemplate: `Hello SK Travels,
I would like to book an Airport Pickup/Drop.
Trip Details:
- Pickup Location: 
- Drop Location: 
- Date & Time: 
- Passengers: `
    },
    {
      id: 'outstation',
      titleKey: 'serviceOutstationTitle',
      descKey: 'serviceOutstationDesc',
      icon: <Compass className="w-6 h-6 text-[#D4AF37]" />,
      whatsappTemplate: `Hello SK Travels,
I would like to book an Outstation Trip.
Trip Details:
- From: 
- To: 
- Travel Date: 
- Passengers: `
    },
    {
      id: 'local',
      titleKey: 'serviceLocalTitle',
      descKey: 'serviceLocalDesc',
      icon: <MapPin className="w-6 h-6 text-[#D4AF37]" />,
      whatsappTemplate: `Hello SK Travels,
I would like to book a Local City Ride (8 Hours / 80 Kilometers).
Trip Details:
- Date: 
- Passengers: `
    },
    {
      id: 'corporate',
      titleKey: 'serviceCorporateTitle',
      descKey: 'serviceCorporateDesc',
      icon: <Building className="w-6 h-6 text-[#D4AF37]" />,
      whatsappTemplate: `Hello SK Travels,
I would like to book Corporate Travel service.
Travel Details:
- Pickup Point: 
- Date & Time: 
- Company Name: `
    },
    {
      id: 'family',
      titleKey: 'serviceFamilyTitle',
      descKey: 'serviceFamilyDesc',
      icon: <Users className="w-6 h-6 text-[#D4AF37]" />,
      whatsappTemplate: `Hello SK Travels,
I would like to book a Family Tour.
Trip Details:
- Starting Location: 
- Destination: 
- Number of Days: 
- Passengers: `
    },
    {
      id: 'wedding',
      titleKey: 'serviceWeddingTitle',
      descKey: 'serviceWeddingDesc',
      icon: <Heart className="w-6 h-6 text-[#D4AF37]" />,
      whatsappTemplate: `Hello SK Travels,
I would like to book/inquire about Wedding Transportation.
Event Details:
- Date: 
- Vehicle decoration required: [Yes/No]
- Travel plan summary: `
    }
  ];

  const handleInquireNow = (template) => {
    const whatsappPhone = calculatorRates.config.whatsappPhone;
    const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(template)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="services" className="py-20 bg-[#0D0D0D] relative border-b border-white/5">
      <div className="absolute top-0 right-10 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#D4AF37]">
            {t('navServices')}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            {t('servicesTitle')}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg">
            {t('servicesSubtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-2xl bg-glass-card shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/5 flex flex-col items-start text-left justify-between group hover:border-[#D4AF37]/35 transition-all duration-300 relative overflow-hidden"
            >
              {/* Highlight Overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#D4AF37]/3 to-transparent pointer-events-none" />

              <div className="flex flex-col items-start gap-4">
                {/* Custom Icon Box */}
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center group-hover:border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/5 transition-all duration-300">
                  {service.icon}
                </div>

                {/* Service Name */}
                <h3 className="font-serif font-bold text-lg text-white mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {t(service.titleKey)}
                </h3>

                {/* Blurb */}
                <p className="font-sans text-xs text-gray-400 leading-relaxed mb-6 font-medium">
                  {t(service.descKey)}
                </p>
              </div>

              {/* Action trigger */}
              <button
                onClick={() => handleInquireNow(service.whatsappTemplate)}
                className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#D4AF37] hover:text-white transition-colors mt-auto group-2"
              >
                <MessageCircle className="w-3.5 h-3.5" fill="currentColor" />
                <span>{t('btnBookWhatsApp')}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

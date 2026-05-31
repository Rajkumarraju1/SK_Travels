import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Logo from './Logo';
import { Menu, X, Globe } from 'lucide-react';

const Navbar = () => {
  const { toggleLanguage, language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', labelKey: 'navHome' },
    { id: 'services', labelKey: 'navServices' },
    { id: 'fleet', labelKey: 'navFleet' },
    { id: 'packages', labelKey: 'navPackages' },
    { id: 'why-us', labelKey: 'navWhyUs' },
    { id: 'faq', labelKey: 'navFaq' },
    { id: 'about', labelKey: 'navAbout' },
    { id: 'contact', labelKey: 'navContact' },
  ];

  const handleScrollTo = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D0D0D]/90 backdrop-blur-md border-b border-[#D4AF37]/15 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Clickable */}
          <div
            onClick={() => handleScrollTo('hero')}
            className="cursor-pointer transition-transform duration-300 hover:scale-102"
          >
            <Logo className="h-10 sm:h-12" />
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className="font-sans text-xs font-semibold tracking-wider text-gray-300 hover:text-[#D4AF37] uppercase transition-colors duration-300"
              >
                {t(item.labelKey)}
              </button>
            ))}

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D4AF37]/30 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{t('btnLanguage')}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Quick Lang Toggle for Mobile */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#D4AF37]/30 text-[10px] font-bold text-[#D4AF37]"
            >
              <Globe className="w-3 h-3" />
              <span>{language === 'en' ? 'తెలుగు' : 'EN'}</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#D4AF37] p-1 border border-[#D4AF37]/20 rounded-md hover:bg-white/5 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 top-[60px] z-30 bg-[#0D0D0D]/95 backdrop-blur-lg border-t border-white/5 flex flex-col items-center justify-center gap-6 transition-all duration-500 lg:hidden ${
          isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
        }`}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleScrollTo(item.id)}
            className="font-sans text-lg font-bold tracking-widest text-gray-200 hover:text-[#D4AF37] uppercase transition-colors duration-300"
          >
            {t(item.labelKey)}
          </button>
        ))}

        <button
          onClick={() => {
            toggleLanguage();
            setIsOpen(false);
          }}
          className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#D4AF37] text-sm font-bold text-[#D4AF37] bg-[#D4AF37]/5 hover:bg-[#D4AF37] hover:text-black transition-all"
        >
          <Globe className="w-4 h-4" />
          <span>{t('btnLanguage')}</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

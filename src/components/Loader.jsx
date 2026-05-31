import React, { useEffect, useState } from 'react';
import Logo from './Logo';

const Loader = () => {
  const [visible, setVisible] = useState(true);
  const [animationClass, setAnimationClass] = useState('opacity-100');

  useEffect(() => {
    // Show loader for at least 1500ms for premium branding impact
    const timer = setTimeout(() => {
      setAnimationClass('opacity-0 scale-95 pointer-events-none');
      const removeTimer = setTimeout(() => {
        setVisible(false);
      }, 600); // match transition duration
      return () => clearTimeout(removeTimer);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0D0D] transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${animationClass}`}
    >
      {/* Premium Background Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_60%)] pointer-events-none" />

      {/* Loader Content */}
      <div className="relative flex flex-col items-center gap-6">
        {/* Breathing Logo Wrapper */}
        <div className="animate-[pulse_2s_infinite_ease-in-out]">
          <Logo className="h-24 sm:h-28" showText={true} />
        </div>

        {/* Thin Luxury Gold Spinner */}
        <div className="relative w-12 h-12 mt-4">
          <div className="absolute inset-0 rounded-full border border-gray-800" />
          <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#D4AF37] animate-spin" />
        </div>

        {/* Elegant Text */}
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gray-500 mt-2 font-medium">
          Loading Luxury Journey...
        </p>
      </div>
    </div>
  );
};

export default Loader;

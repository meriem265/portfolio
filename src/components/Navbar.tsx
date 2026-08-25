import React from 'react';

export const Navbar: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 60;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-6 px-8 sm:px-12 lg:px-16 grid grid-cols-3 items-center pointer-events-none">
      {/* Left Column: Subtle Branding Link */}
      <div className="pointer-events-auto flex items-center">
        <button
          onClick={() => scrollToSection('hero')}
          className="font-serif text-lg text-ivory-200/70 hover:text-ivory-50 tracking-wider transition-colors"
        >
          M&bull;A
        </button>
      </div>

      {/* Center Column: WORK • ABOUT • CONTACT (IN THE MIDDLE) */}
      <nav className="flex items-center justify-center gap-8 sm:gap-10 pointer-events-auto">
        <button
          onClick={() => scrollToSection('work')}
          className="text-xs sm:text-sm font-mono tracking-[0.25em] uppercase text-ivory-200 hover:text-[#d97746] transition-colors"
        >
          WORK
        </button>
        <button
          onClick={() => scrollToSection('about')}
          className="text-xs sm:text-sm font-mono tracking-[0.25em] uppercase text-ivory-200 hover:text-[#d97746] transition-colors"
        >
          ABOUT
        </button>
        <button
          onClick={() => scrollToSection('contact')}
          className="text-xs sm:text-sm font-mono tracking-[0.25em] uppercase text-ivory-200 hover:text-[#d97746] transition-colors font-medium"
        >
          CONTACT
        </button>
      </nav>

      {/* Right Column: START A PROJECT Button */}
      <div className="pointer-events-auto flex justify-end">
        <button
          onClick={() => scrollToSection('contact')}
          className="px-5 py-2 border border-ivory-100/25 hover:border-[#d97746] text-xs font-mono tracking-[0.2em] uppercase text-ivory-100 hover:text-white hover:bg-[#38121e]/60 transition-all duration-300 backdrop-blur-md rounded-sm"
        >
          START A PROJECT
        </button>
      </div>
    </header>
  );
};



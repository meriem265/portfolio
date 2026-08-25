import React from 'react';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative w-full pt-16 sm:pt-20 pb-16 px-8 sm:px-12 lg:px-16"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">

        {/* Section Label */}
        <div className="mb-4">
          <span className="font-mono text-xs text-[#d97746] tracking-[0.25em] uppercase">
            — CONTACT
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-ivory-50 tracking-tight leading-[1.05] mb-8">
          Let's shoot <br />
          <span className="italic font-normal text-[#e28755]">your opening scene</span>.
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-ivory-300 font-light max-w-2xl mx-auto leading-relaxed mb-16">
          Restaurants, boutiques, ateliers... if your brand has an atmosphere, it deserves a website that plays it back.
        </p>

        {/* Minimal Footer */}
        <div className="pt-16 border-t border-ivory-100/10 w-full flex flex-col items-center justify-center">
          <span className="font-serif font-light text-3xl sm:text-4xl tracking-[0.25em] text-ivory-100">
            MERIEM ACHOUR
          </span>
          <p className="font-mono text-xs text-ivory-400 tracking-[0.25em] uppercase mt-3">
            CODE-DRIVEN &bull; STORY-LED // TUNISIA &copy; {new Date().getFullYear()}
          </p>
        </div>

      </div>
    </section>
  );
};
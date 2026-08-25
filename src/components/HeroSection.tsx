import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <section 
      id="hero"
      className="relative w-full h-screen max-h-screen flex flex-col justify-between items-center overflow-hidden pt-20 sm:pt-24 pb-8 bg-gradient-to-b from-[#250d14] via-[#1c080e] to-[#16060a]"
    >
      {/* Central Soft Warm Radial Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-to-r from-sienna-700/20 via-burgundy-700/15 to-transparent rounded-full blur-[130px] pointer-events-none z-0" 
        aria-hidden="true" 
      />

      {/* Main Center Stage: Oversized Dual-Color Typography + Cutout */}
      <div className="relative w-full flex-1 flex items-center justify-center my-auto min-h-0">
        
        {/* Layer 1: Oversized Editorial Typography */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0">
          {/* Top Line: MERIEM (Ivory) */}
          <span className="font-serif font-light text-6xl sm:text-8xl md:text-[10rem] lg:text-[13rem] xl:text-[15.5rem] leading-[0.82] tracking-tight text-ivory-100 text-center whitespace-nowrap">
            MERIEM
          </span>
          {/* Bottom Line: ACHOUR (Sienna / Amber) */}
          <span className="font-serif font-light text-6xl sm:text-8xl md:text-[10rem] lg:text-[13rem] xl:text-[15.5rem] leading-[0.82] tracking-tight text-[#d97746] text-center whitespace-nowrap -mt-3 sm:-mt-6 lg:-mt-10">
            ACHOUR
          </span>
        </div>

        {/* Layer 2: Walking Cutout Figure overlapping in foreground */}
        <div className="relative z-10 flex flex-col items-center justify-end h-full pt-4">
          {/* Gentle Walking Bob & Sway */}
          <div className="relative animate-walk-bob animate-walk-sway origin-bottom">
            <img 
              src="/assets/meriem-cutout-hero.png"
              alt="Meriem Achour"
              className="w-auto h-[48vh] sm:h-[54vh] md:h-[58vh] max-h-[620px] max-w-[85vw] object-contain select-none drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)] filter contrast-[1.03] brightness-[0.98]"
              loading="eager"
            />
          </div>

          {/* Soft Floor Shadow */}
          <div 
            className="w-40 sm:w-56 md:w-72 h-5 sm:h-7 bg-black/90 rounded-[100%] blur-md -mt-3 sm:-mt-5 animate-shadow-breathe"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Bottom Stage: Narrative Text Left + SCROLL Indicator Right */}
      <div className="relative z-20 w-full max-w-7xl px-8 sm:px-12 lg:px-16 flex items-end justify-between shrink-0 pt-2">
        {/* Bottom Left Narrative Text */}
        <div className="max-w-xs sm:max-w-sm">
          <p className="font-serif text-base sm:text-xl lg:text-2xl text-ivory-100 font-light leading-snug tracking-wide">
            Websites that open like a<br />
            <span className="italic text-[#d97746]">film</span>, not a brochure.
          </p>
        </div>

        {/* Bottom Right Scroll Indicator */}
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-ivory-300/80">
            SCROLL
          </span>
          <div className="w-px h-9 bg-gradient-to-b from-[#d97746] to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
};




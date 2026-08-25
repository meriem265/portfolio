import React, { useState, useRef } from 'react';
import { motion, useInView, useSpring } from 'framer-motion';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  // 3D Tilt & Dynamic Cursor tracking for the photo card
  const photoCardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // Spring physics for buttery smooth 3D tilt
  const rotateX = useSpring(0, { stiffness: 350, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 350, damping: 22 });
  const scale = useSpring(1, { stiffness: 350, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!photoCardRef.current) return;
    const rect = photoCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Percentage 0 - 100
    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;
    setMousePos({ x: percentX, y: percentY });

    // Calculate 3D tilt angles (-10deg to +10deg)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const tiltX = -((y - centerY) / centerY) * 10;
    const tiltY = ((x - centerX) / centerX) * 10;

    rotateX.set(tiltX);
    rotateY.set(tiltY);
    scale.set(1.03);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    setMousePos({ x: 50, y: 50 });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-20 px-8 sm:px-12 lg:px-16 bg-[#1f0b10] border-t border-ivory-100/5 overflow-hidden"    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        {/* LEFT COLUMN: Framed Portrait Photo Card with 3D Tilt & Cursor Dynamics */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center [perspective:1000px]"
        >
          <motion.div
            ref={photoCardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              scale,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full max-w-[420px] rounded-xl overflow-hidden bg-[#16060a] border border-ivory-100/15 hover:border-[#d97746]/60 shadow-[0_25px_60px_rgba(0,0,0,0.9)] p-3 transition-colors duration-300 group cursor-crosshair"
          >
            {/* Dynamic Specular Light Sheen */}
            {isHovered && (
              <div
                className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300 opacity-80"
                style={{
                  background: `radial-gradient(circle 240px at ${mousePos.x}% ${mousePos.y}%, rgba(217, 119, 70, 0.25), transparent 70%)`,
                }}
              />
            )}

            {/* Portrait Image Container */}
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-black select-none">
              <img
                src="/assets/meriem-portrait-headshot.png"
                alt="Meriem Achour"
                className="w-full h-full object-cover object-center filter grayscale-[35%] contrast-[1.06] brightness-[0.98] group-hover:grayscale-0 group-hover:brightness-105 group-hover:scale-105 transition-all duration-700 ease-out"
              />

              {/* Cinematic Viewfinder / Reticle on Mouse Movement */}
              {isHovered && (
                <div
                  className="absolute pointer-events-none z-20 w-16 h-16 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out flex items-center justify-center"
                  style={{
                    left: `${mousePos.x}%`,
                    top: `${mousePos.y}%`,
                  }}
                >
                  {/* Outer Ring */}
                  <div className="absolute inset-0 rounded-full border border-[#d97746] shadow-[0_0_12px_rgba(217,119,70,0.6)] animate-pulse" />
                  {/* Crosshairs */}
                  <div className="w-px h-5 bg-[#d97746]" />
                  <div className="h-px w-5 bg-[#d97746] absolute" />
                  <div className="absolute -bottom-5 font-mono text-[9px] text-[#e28755] tracking-widest uppercase bg-black/80 px-1.5 py-0.5 rounded border border-[#d97746]/30">
                    TARGET [{Math.round(mousePos.x)}, {Math.round(mousePos.y)}]
                  </div>
                </div>
              )}

              {/* Film Roll Corner Marks */}
              <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-ivory-100/40 pointer-events-none" />
              <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-ivory-100/40 pointer-events-none" />
              <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-ivory-100/40 pointer-events-none" />
              <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-ivory-100/40 pointer-events-none" />
            </div>

            {/* Bottom Card Labels: MERIEM ACHOUR on left, ISO 400 on right */}
            <div className="flex items-center justify-between px-3 pt-3 pb-1 font-mono text-[10px] tracking-[0.25em] text-ivory-300 uppercase">
              <span className="flex items-center gap-1.5 text-ivory-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d97746]" />
                MERIEM ACHOUR
              </span>
              <span className="text-ivory-400">ISO 400 &bull; 35MM</span>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Editorial Narrative */}
        <div className="lg:col-span-7 flex flex-col justify-center">

          {/* Section Label */}
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs text-[#d97746] tracking-[0.2em] uppercase">
              — PROFILE
            </span>
          </div>


          {/* Main Headline */}
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-ivory-50 tracking-tight leading-[1.15] mb-8">
            I build websites that <br />
            <span className="italic font-normal text-[#d97746]">feel directed</span>, not just designed.
          </h2>

          {/* Body Paragraphs */}
          <div className="space-y-6 text-ivory-300 text-base sm:text-lg font-light leading-relaxed mb-8 max-w-2xl">
            <p>
              Meriem Achour, developer based in Tunisie. I create story-driven websites for restaurants, ateliers, and shops that want more than a template. Computer Science student at ISIMA Mahdia, with hands-on experience building a data platform and embedded AI assistant at BTS Bank.
            </p>
            <p>
              I don't just write code that works, I build interfaces that feel alive, using cinematic pacing and AI to make every interaction count.
            </p>
          </div>

          {/* Punchline */}
          <div className="font-mono text-xs sm:text-sm font-semibold tracking-[0.25em] text-ivory-200 uppercase">
            CODE-DRIVEN. STORY-LED.
          </div>

        </div>

      </div>
    </section>
  );
};


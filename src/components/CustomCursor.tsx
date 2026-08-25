import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth springs for cursor positioning
  const cursorX = useSpring(0, { stiffness: 450, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 450, damping: 28 });
  
  const auraX = useSpring(0, { stiffness: 180, damping: 24 });
  const auraY = useSpring(0, { stiffness: 180, damping: 24 });

  useEffect(() => {
    // Only show custom cursor on non-touch devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      auraX.set(e.clientX);
      auraY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('button, a, input, textarea, [data-cursor-interactive="true"]');
        setIsPointer(!!interactive);
        
        const card = target.closest('[data-cursor-glow="true"]');
        setIsHovered(!!card);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, auraX, auraY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-300">
      {/* Outer Ember Halo */}
      <motion.div
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isPointer ? 1.8 : isHovered ? 2.5 : 1,
          opacity: isPointer ? 0.8 : 0.4,
        }}
        transition={{ duration: 0.2 }}
        className="w-10 h-10 rounded-full bg-gradient-to-r from-ember-500/30 to-sienna-500/20 blur-md"
      />

      {/* Center Precise Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isPointer ? 0.6 : 1,
          backgroundColor: isPointer ? '#ff541e' : '#f4ede2',
        }}
        className="w-2 h-2 rounded-full ring-1 ring-ember-500/50 shadow-sm shadow-ember-500/80"
      />
    </div>
  );
};
